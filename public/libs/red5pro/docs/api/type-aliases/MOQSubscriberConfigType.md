[**Red5 Web SDK v17.0.0-beta.4**](../README.md)

***

[Red5 Web SDK](../globals.md) / MOQSubscriberConfigType

# Type Alias: MOQSubscriberConfigType

> **MOQSubscriberConfigType** = `object`

## Properties

### app

> **app**: `string`

***

### audioLanguages?

> `optional` **audioLanguages?**: readonly `string`[]

Ordered basic language ranges for automatic audio choice in the chosen scope.
Omitted: catalog order.

***

### authority?

> `optional` **authority?**: `string`

***

### authorization?

> `optional` **authorization?**: `AuthorizationSettings`

***

### canvasElementId?

> `optional` **canvasElementId?**: `string`

***

### catalogBootstrap?

> `optional` **catalogBootstrap?**: `MOQCatalogBootstrap`

***

### catalogTrackName?

> `optional` **catalogTrackName?**: `string`

Track the player subscribes as the catalog.
Omitted: the player default, `catalog`.

***

### certKey?

> `optional` **certKey?**: `string`

***

### connectionParams?

> `optional` **connectionParams?**: `object`

#### Index Signature

\[`key`: `string`\]: `any`

***

### draftVersion?

> `optional` **draftVersion?**: `DraftVersion`

***

### drmConfig?

> `optional` **drmConfig?**: `DrmConfig`

***

### endpoint?

> `optional` **endpoint?**: `string`

***

### gapTimeout?

> `optional` **gapTimeout?**: `number`

***

### host?

> `optional` **host?**: `string`

***

### initialVolume?

> `optional` **initialVolume?**: `number`

***

### lateFrameThreshold?

> `optional` **lateFrameThreshold?**: `number`

***

### locmafDecoding?

> `optional` **locmafDecoding?**: `"mse"` \| `"frame"`

***

### mediaElementId

> **mediaElementId**: `string`

***

### mediaSource?

> `optional` **mediaSource?**: `MediaSourceLike`

***

### messageChannel?

> `optional` **messageChannel?**: `MOQSubscriberMessageChannelConfig`

Optional internally managed data messaging channel.

***

### moqLogLevel?

> `optional` **moqLogLevel?**: `LogLevel`

***

### mseMediaSourceOptions?

> `optional` **mseMediaSourceOptions?**: `MseMediaSourceOptions`

***

### muted?

> `optional` **muted?**: `boolean`

***

### muteOnAutoplayRestriction?

> `optional` **muteOnAutoplayRestriction?**: `boolean`

***

### namespace?

> `optional` **namespace?**: `string`

***

### port

> **port**: `number`

***

### preferSoftwareDecoder?

> `optional` **preferSoftwareDecoder?**: `boolean`

***

### prefetchCatalog?

> `optional` **prefetchCatalog?**: `boolean`

***

### protocol

> **protocol**: `"ws"` \| `"wss"` \| `"http"` \| `"https"`

***

### selection?

> `optional` **selection?**: `SelectionConfig`

Tune-in presentation. Omitted fields use the player default.
`renderGroup: null` is the unassigned pool, not an omitted field.

***

### showControls?

> `optional` **showControls?**: `boolean`

***

### stats?

> `optional` **stats?**: [`StatsConfig`](StatsConfig.md)

***

### streamName?

> `optional` **streamName?**: `string`

***

### subscriptionId?

> `optional` **subscriptionId?**: `string`

***

### useNativeControls?

> `optional` **useNativeControls?**: `boolean`

***

### videoAudioElementId?

> `optional` **videoAudioElementId?**: `string`

***

### warmStart?

> `optional` **warmStart?**: `boolean`
