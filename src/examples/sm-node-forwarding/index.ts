/*
Copyright © 2015 Infrared5, Inc. All rights reserved.

The accompanying code comprising examples for use solely in conjunction with Red5 Pro (the "Example Code")
is  licensed  to  you  by  Infrared5  Inc.  in  consideration  of  your  agreement  to  the  following
license terms  and  conditions.  Access,  use,  modification,  or  redistribution  of  the  accompanying
code  constitutes your acceptance of the following license terms and conditions.

Permission is hereby granted, free of charge, to you to use the Example Code and associated documentation
files (collectively, the "Software") without restriction, including without limitation the rights to use,
copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions:

The Software shall be used solely in conjunction with Red5 Pro. Red5 Pro is licensed under a separate end
user  license  agreement  (the  "EULA"),  which  must  be  executed  with  Infrared5,  Inc.
An  example  of  the EULA can be found on our website at: https://account.red5.net/assets/LICENSE.txt.

The above copyright notice and this license shall be included in all copies or portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,  INCLUDING  BUT
NOT  LIMITED  TO  THE  WARRANTIES  OF  MERCHANTABILITY, FITNESS  FOR  A  PARTICULAR  PURPOSE  AND
NONINFRINGEMENT.   IN  NO  EVENT  SHALL INFRARED5, INC. BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN  AN  ACTION  OF  CONTRACT,  TORT  OR  OTHERWISE,  ARISING  FROM,  OUT  OF  OR  IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

import '@/components/r5-header'
import { wireExampleLog } from '@/lib/example-log'
import { authenticateMinimal, readStreamManagerError } from '@/service/stream-manager'
import { applyTheme, loadSettings } from '@/settings'

interface NodeStatus {
  nodeEvent?: { nodeId: string; publicIp?: string; privateIp?: string }
  scalingEvent?: { state: string }
}

const form = document.querySelector<HTMLFormElement>('#forwarding-form')!
const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!
const settings = loadSettings()
const log = wireExampleLog()
applyTheme(settings.theme)
form.querySelector<HTMLInputElement>('input[name=host]')!.value = settings.host
form.querySelector<HTMLInputElement>('input[name=group]')!.value = settings.nodeGroupName

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  const data = new FormData(form)
  const group = String(data.get('group')).trim()
  const password = form.querySelector<HTMLInputElement>('input[name=password]')!
  button.disabled = true
  try {
    const endpoint = new URL('https://' + String(data.get('host')).trim())
    if (endpoint.username || endpoint.password || endpoint.pathname !== '/' || endpoint.search || endpoint.hash) {
      throw new Error('Enter the Stream Manager hostname and optional port.')
    }
    const host = endpoint.host
    const token = await authenticateMinimal(String(data.get('username')), password.value, {
      ...settings,
      host,
      streamManagerApiVersion: 'v1',
    })
    password.value = ''
    const base = `https://${host}/as/v1`
    const get = (url: string): Promise<Response> =>
      fetch(url, { headers: { Authorization: `Bearer ${token}` }, redirect: 'error' })
    const inventory = await get(`${base}/admin/nodegroup/status/${encodeURIComponent(group)}`)
    if (!inventory.ok) {
      throw new Error(await readStreamManagerError(inventory))
    }
    const nodes: NodeStatus[] = await inventory.json()
    const node = nodes.find(
      ({ nodeEvent, scalingEvent }) =>
        scalingEvent?.state === 'INSERVICE' && (nodeEvent?.publicIp || nodeEvent?.privateIp)
    )?.nodeEvent
    if (!node) {
      throw new Error('The NodeGroup has no in-service node with a registered address.')
    }
    const address = node.publicIp || node.privateIp!
    const authority = address.includes(':') ? `[${address}]` : address
    const target = `http://${authority}:${data.get('port')}/api/v1/server`
    const query = new URLSearchParams({ nodegroup: group, target })
    const requests = [
      ['v1 query', `${base}/proxy/forward/?${query}`],
      ['v1 path', `${base}/proxy/forward/${encodeURIComponent(group)}/${encodeURIComponent(node.nodeId)}/api/v1/server`],
    ]
    log.log(`Checking node ${node.nodeId}`)
    for (const [label, url] of requests) {
      const response = await get(url)
      if (response.ok) {
        log.log(`${label} HTTP ${response.status}
${JSON.stringify(await response.json(), null, 2)}`)
      } else {
        log.log(`${label} HTTP ${response.status}: ${await readStreamManagerError(response)}`)
      }
    }
  } catch (error) {
    log.log(error instanceof Error ? error.message : String(error))
  } finally {
    password.value = ''
    button.disabled = false
  }
})
