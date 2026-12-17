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


export type SubscribeReconnectPolicyType = 'regression' | 'timeout' | 'disconnect' | 'excessive-rtt'

export interface SubscribeResiliencyFormElements {
  enabledInput: HTMLInputElement
  policyTypeSelect: HTMLSelectElement
  iceTimeoutIntervalSelect: HTMLSelectElement
}

export interface SubscribeReconnectConfig {
  enabled: boolean
  policyType: SubscribeReconnectPolicyType
  iceTimeoutInterval: number
}

const DEFAULT_ICE_TIMEOUT_INTERVAL = 5000

export function readSubscribeReconnectConfig(
  elements: SubscribeResiliencyFormElements
): SubscribeReconnectConfig {
  const iceTimeoutInterval = parseInt(elements.iceTimeoutIntervalSelect.value, 10)

  return {
    enabled: elements.enabledInput.checked,
    policyType: elements.policyTypeSelect.value as SubscribeReconnectPolicyType,
    iceTimeoutInterval:
      Number.isFinite(iceTimeoutInterval) && iceTimeoutInterval > 0
        ? iceTimeoutInterval
        : DEFAULT_ICE_TIMEOUT_INTERVAL,
  }
}

export function toRenegotiationPolicy(
  config: SubscribeReconnectConfig
): RenegotiationPolicyType | undefined {
  if (!config.enabled) {
    return undefined
  }

  return {
    type: config.policyType,
    iceTimeoutInterval: config.iceTimeoutInterval,
  }
}

export function setSubscribeResiliencyFormEnabled(
  elements: SubscribeResiliencyFormElements,
  enabled: boolean
): void {
  elements.enabledInput.disabled = !enabled
  elements.policyTypeSelect.disabled = !enabled
  elements.iceTimeoutIntervalSelect.disabled = !enabled
}

export function formatSubscribeReconnectConfig(config: SubscribeReconnectConfig): string {
  if (!config.enabled) {
    return 'reconnect disabled'
  }

  return `reconnect enabled (policy=${config.policyType}, iceTimeoutInterval=${config.iceTimeoutInterval}ms)`
}
