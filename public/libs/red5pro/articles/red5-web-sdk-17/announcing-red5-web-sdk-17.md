# Introducing the Red5 Web SDK 17: WebRTC and Media over QUIC (MOQ), Together

Today we are releasing **Red5 Web SDK 17**. The Red5 Pro HTML SDK is now the **Red5 Web SDK**, and we are officially announcing its support for **Media over QUIC (MOQ)** in the browser, alongside the WebRTC (WHIP/WHEP) and HLS clients you already use.

It's a new name, a new package, and a new way to ship. This post covers what changed, why, and how to upgrade.

## Why "Web SDK"?

The [Red5 Pro HTML SDK](https://github.com/red5pro/red5pro-webrtc-sdk) has been known for delivering WebRTC experiences in the browser. The SDK now covers more than one transport, and the name reflects that. WebRTC works as you know it, with MOQ alongside it.

MOQ is a new, QUIC-based transport for live media. It's built for low latency and for scaling out through relays. If you looked closely at 16.x, you may have already spotted our early MOQ clients. We introduced them quietly, and with 17 we're announcing them as a core part of the SDK. We think MOQ is an important technology for live streaming, and you can try it today without learning a second SDK or adopting a second toolchain.

The renamed SDK also works with both of our server platforms:

- [Red5 Cloud](https://cloud.red5.net): our hosted platform (PaaS) for easily managing deployments.
- [Red5 Pro](https://account.red5.net): licensed, downloadable server releases that your own team deploys and manages on all major cloud platforms.

## What's in the box

| Capability | Clients |
| :--- | :--- |
| **WebRTC** | `WHIPClient` (publish), `WHEPClient` (subscribe), `MessageChannel`, `PubNubClient` |
| **HLS** | `HLSSubscriber`, `LiveSeekClient` |
| **MOQ** | `MOQPublisher`, `MOQSubscriber`, `MOQCatalog`, `MOQMessageChannel` |

The MOQ clients cover the full publish-and-play workflow:

- **Publish** from a camera or your own `MediaStream`, with optional **simulcast** ladders, publisher-side **timeline** tracks, and CAT-token **authorization**.
- **Subscribe and play** with an automatically chosen render path (LOC/WebCodecs or CMAF/MSE). You get catalog-driven track selection and language preferences, plus DRM-capable CMAF playback.
- **Inspect** a stream's tracks with `MOQCatalog`, without starting playback.
- **Message** between participants with `MOQMessageChannel`, either on the media connection or on a separate sidecar connection.
- **Negotiate** MOQ Transport (MoQT) drafts 14, 16, 18, and 22 with a relay. Leave `draftVersion` unset and the SDK negotiates for you.

If you know `WHIPClient` and `WHEPClient`, you already know the shape of the MOQ clients: `init()`, `publish()` or `subscribe()`, and `on('*', ...)`.

```js
const { MOQPublisher, MOQSubscriber } = red5websdk

const publisher = new MOQPublisher()
await publisher.init({
  endpoint: 'https://relay.example.com:4433/moq',
  namespace: 'live/mystream',
  mediaElementId: 'red5pro-publisher'
})
await publisher.publish()

// ...and on the viewer's page
const subscriber = new MOQSubscriber()
await subscriber.init({
  endpoint: 'https://relay.example.com:4433/moq',
  namespace: 'live/mystream',
  mediaElementId: 'red5pro-subscriber'
})
await subscriber.subscribe()
```

## Pick the build that fits

Version 17 ships as one full SDK and two focused builds. All three are built from the same source and share the same global.

| Build | Script / npm import | Includes | Minified size* |
| :--- | :--- | :--- | :--- |
| **Full** | `red5-web-sdk.min.js` / `red5-web-sdk` | WebRTC, HLS, Live Seek, PubNub, and MOQ | ~1.8 MB |
| **WebRTC** | `red5-web-sdk-webrtc.min.js` / `red5-web-sdk/webrtc` | WHIP, WHEP, HLS, Live Seek, PubNub | ~170 KB |
| **MOQ** | `red5-web-sdk-moq.min.js` / `red5-web-sdk/moq` | MOQ publisher, subscriber, catalog, message channel | ~1.7 MB |

*UMD builds before compression.

How to choose:

- **Using both WebRTC and MOQ, or still deciding?** Use the **full** SDK.
- **WebRTC or HLS only?** Use the **WebRTC** build. It's roughly **90% smaller** than the full SDK, because it doesn't carry any MOQ code. If you're upgrading an existing WebRTC app, this is the drop-in choice.
- **MOQ only?** Use the **MOQ** build. It includes no WHIP/WHEP code.

From a script tag:

```html
<!-- Full -->
<script src="https://cdn.jsdelivr.net/npm/red5-web-sdk@latest/red5-web-sdk.min.js"></script>

<!-- or WebRTC/HLS only -->
<script src="https://cdn.jsdelivr.net/npm/red5-web-sdk@latest/red5-web-sdk-webrtc.min.js"></script>

<!-- or MOQ only -->
<script src="https://cdn.jsdelivr.net/npm/red5-web-sdk@latest/red5-web-sdk-moq.min.js"></script>
```

> **Load only one script per page.** All three builds attach `window.red5websdk`, so a second script overwrites the first.

From npm:

```js
import { WHIPClient, MOQPublisher } from 'red5-web-sdk'
import { WHEPClient } from 'red5-web-sdk/webrtc'
import { MOQSubscriber } from 'red5-web-sdk/moq'
```

## Upgrading from 16.x

17.0.0 is a **major release** because the package name and file names changed. The client APIs did not change.

**1. Swap the package.** `red5pro-webrtc-sdk` is deprecated.

```sh
npm uninstall red5pro-webrtc-sdk
npm install red5-web-sdk
```

**2. Update your imports.**

```js
// before
import { WHIPClient, WHEPClient } from 'red5pro-webrtc-sdk'
// after
import { WHIPClient, WHEPClient } from 'red5-web-sdk'
// or, for a smaller WebRTC-only bundle
import { WHIPClient, WHEPClient } from 'red5-web-sdk/webrtc'
```

**3. Update your script tags** (CDN or self-hosted).

```html
<!-- before -->
<script src="https://cdn.jsdelivr.net/npm/red5pro-webrtc-sdk@latest/red5pro-sdk.min.js"></script>
<!-- after -->
<script src="https://cdn.jsdelivr.net/npm/red5-web-sdk@latest/red5-web-sdk.min.js"></script>
```

For script-tag pages, the new global is `window.red5websdk`. Throughout 17.x, `window.red5prosdk` points to the same object, so existing code that uses `red5prosdk` keeps working while you migrate.

### What stays the same

- `WHIPClient`, `WHEPClient`, HLS, Live Seek, the MOQ clients, and their configuration and events.
- Event type strings.
- Default `mediaElementId` values (`red5pro-publisher`, `red5pro-subscriber`).
- `red5pro-media.css` and its `red5pro-media-*` classes.

The full details are in the [Migration Guide](https://github.com/red5pro/red5-web-sdk/blob/main/MIGRATION_GUIDE.md#migrating-from-16x-to-1700).

## Things to know before you try MOQ

- MOQ needs a **MOQ relay** to publish to and play from. It also needs a browser with **WebTransport** support.
- Simulcast ladders in `MOQPublisher` use the browser's insertable-streams APIs, which are currently available in Chromium-based browsers.

## Get started

- Install: `npm install red5-web-sdk`
- [README and Quick Start](https://github.com/red5pro/red5-web-sdk/blob/main/README.md)
- MOQ guides: [MOQPublisher](https://github.com/red5pro/red5-web-sdk/blob/main/docs/moq-publisher.md), [MOQSubscriber](https://github.com/red5pro/red5-web-sdk/blob/main/docs/moq-subscriber.md), [MOQCatalog](https://github.com/red5pro/red5-web-sdk/blob/main/docs/moq-catalog.md), [MOQMessageChannel](https://github.com/red5pro/red5-web-sdk/blob/main/docs/moq-message-channel.md)
- WebRTC guides: [WHIPClient](https://github.com/red5pro/red5-web-sdk/blob/main/docs/whip-client.md), [WHEPClient](https://github.com/red5pro/red5-web-sdk/blob/main/docs/whep-client.md)
- [Migration Guide](https://github.com/red5pro/red5-web-sdk/blob/main/MIGRATION_GUIDE.md#migrating-from-16x-to-1700) and [Changelog](https://github.com/red5pro/red5-web-sdk/blob/main/CHANGES.md)

We'd like to hear what you build with it. If you hit a rough edge, tell us.
