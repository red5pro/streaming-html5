# WHIP Optimization (`whip-optimization`)

This example builds directly on the basic `WHIPClient` publish flow and adds controls for the `optimizationParams` init configuration.

At a high level:

- create a `WHIPClient`
- provide a preview of the media to be streamed
- choose `degradationPreference` and `contentHint`
- pass those values as `optimizationParams` into publisher initialization
- publish normally

## What This Example Demonstrates

- WHIP publishing with explicit sender optimization hints
- `degradationPreference` for how the browser trades resolution and framerate when bandwidth is constrained
- `contentHint` for the `MediaStreamTrack` content hint (`''` means None)
- the same start/stop/event lifecycle used by the basic publisher examples
- standalone server and Stream Manager publish from the shared Settings helpers

## Optimization Params

The form maps to this init shape:

```ts
optimizationParams: {
  degradationPreference:
    | 'balanced'
    | 'maintain-framerate'
    | 'maintain-resolution'
    | 'maintain-framerate-and-resolution'
  contentHint:
    | ''
    | 'speech'
    | 'speech-recognition'
    | 'text'
    | 'music'
    | 'detail'
    | 'motion'
}
```

Defaults in this example:

- `degradationPreference`: `balanced`
- `contentHint`: `''` (shown as **None**)

`degradationPreference` is applied to video `RTCRtpSender` parameters. `contentHint` is applied to tracks that expose the property. An empty `contentHint` leaves the track hint unset.

- [degradationPreference](https://developer.mozilla.org/en-US/docs/Web/API/RTCRtpSender/setParameters#degradationpreference)
- [contentHint](https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamTrack/contentHint)

## Minimal Developer Snippet

```ts
const publisher = new WHIPClient()
await publisher.initWithStream(
  {
    endpoint,
    streamName,
    mediaElementId: 'publisher-video',
    connectionParams,
    optimizationParams: {
      degradationPreference: 'maintain-framerate',
      contentHint: 'motion',
    },
  },
  mediaStream
)
await publisher.publish()
```

Use `contentHint: ''` when you want the None default.

## Endpoint and `connectionParams`: Standalone vs Stream Manager

Optimization settings are independent from deployment mode. This example uses `resolveEndpointFromSettings()` and `resolveConnectionParamsFromSettings()`, so the **Use Stream Manager** toggle in Settings switches the target.

### Standalone Server

- `endpoint` targets the server directly.
- `connectionParams` stays empty unless authentication or another plugin needs values.

```ts
const endpoint = `https://${host}:${port}/${app}/whip/endpoint/${streamName}`
const connectionParams = {
  // optional plugin/query params
}
```

### Stream Manager

- `endpoint` targets the Stream Manager proxy.
- `connectionParams` carries node group, optional region, and authentication fields from Settings.

```ts
const endpoint = `https://${host}:${port}/as/${apiVersion}/proxy/whip/${app}/${streamName}`
const connectionParams = {
  nodeGroup: 'default',
  // region, username, password, token when configured
}
```

## Where to Look in This Example

- selected values: `readOptimizationParams()`
- publish flow: `startPublish()`
- stop flow: `stopPublish()`
- event handling: `onPublisherEvent()`

The SDK also exposes `WHIPClient.updateOptimizationParams()` for changing these values on an already publishing client. This example applies them at init and locks the selects while publishing.

---

Pair this with `whep-basic` to watch the published stream. Optimization hints are sender-side and do not require a special subscriber.
