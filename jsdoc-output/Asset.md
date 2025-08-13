# Asset

**카테고리:** Asset

## 속성

### type

**타입:** `AssetFile | null`

## 메서드

### 생성자

#### 매개변수

- `asset`: `Asset` - The ready asset.
- `name`: `string` - A non-unique but human-readable name which can be later used to
- `type`: `"animation"|"audio"|"binary"|"container"|"cubemap"|"css"|"font"|"gsplat"|"json"|"html"|"material"|"model"|"render"|"script"|"shader"|"sprite"|"template"|"text"|"texture"|"textureatlas"` - Type of asset.
- `file` (선택사항): `object` - Details about the file the asset is made from. At the least must
- `file.url` (선택사항): `string` - The URL of the resource file that contains the asset data.
- `file.filename` (선택사항): `string` - The filename of the resource file or null if no filename
- `file.size` (선택사항): `number` - The size of the resource file or null if no size was set
- `file.hash` (선택사항): `string` - The MD5 hash of the resource file data and the Asset data
- `file.contents` (선택사항): `ArrayBuffer` - Optional file contents. This is faster than wrapping
- `data` (선택사항): `object|string` - JSON object or string with additional data about the asset.
- `options` (선택사항): `object` - The asset handler options. For container options see
- `options.crossOrigin` (선택사항): `'anonymous'|'use-credentials'|null` - For use with texture assets

#### 반환

`void`: */

#### 예제

```javascript
asset.on('load', (asset) => {
console.log(`Asset loaded: ${asset.name}`);
});
```

```javascript
asset.on('unload', (asset) => {
console.log(`Asset about to unload: ${asset.name}`);
});
```

```javascript
asset.on('remove', (asset) => {
console.log(`Asset removed: ${asset.name}`);
});
```

```javascript
asset.on('error', (err, asset) => {
console.error(`Error loading asset ${asset.name}: ${err}`);
});
```

```javascript
asset.on('change', (asset, property, newValue, oldValue) => {
console.log(`Asset ${asset.name} has property ${property} changed from ${oldValue} to ${newValue}`);
});
```

```javascript
asset.on('progress', (receivedBytes, totalBytes) => {
console.log(`Asset ${asset.name} progress ${readBytes / totalBytes}`);
});
```

```javascript
asset.on('add:localized', (locale, assetId) => {
console.log(`Asset ${asset.name} has added localized asset ${assetId} for locale ${locale}`);
});
```

```javascript
asset.on('remove:localized', (locale, assetId) => {
console.log(`Asset ${asset.name} has removed localized asset ${assetId} for locale ${locale}`);
});
```

```javascript
const asset = new pc.Asset("a texture", "texture", {
url: "http://example.com/my/assets/here/texture.png"
});
```

### getFileUrl()

Sets the asset name.

#### 반환

`string|null`: The URL. Returns null if the asset has no associated file.

#### 예제

```javascript
const assets = app.assets.find("My Image", "texture");
const img = "&lt;img src='" + assets[0].getFileUrl() + "'&gt;";
```

### getAbsoluteUrl()

Construct an asset URL from this asset's location and a relative path. If the relativePath is a blob or Base64 URI, then return that instead.

#### 매개변수

- `relativePath`: `string` - The relative path to be concatenated to this asset's base url.

#### 반환

`string`: Resulting URL of the asset.

### getLocalizedAssetId()

Returns the asset id of the asset that corresponds to the specified locale.

#### 매개변수

- `locale`: `string` - The desired locale e.g. Ar-AR.

#### 반환

`number`: An asset id or null if there is no asset specified for the desired locale.

### addLocalizedAssetId()

Adds a replacement asset id for the specified locale. When the locale in {@link AppBase#i18n} changes then references to this asset will be replaced with the specified asset id. (Currently only supported by the {@link ElementComponent}).

#### 매개변수

- `locale`: `string` - The locale e.g. Ar-AR.
- `assetId`: `number` - The asset id.

### removeLocalizedAssetId()

Removes a localized asset.

#### 매개변수

- `locale`: `string` - The locale e.g. Ar-AR.

### ready()

Take a callback which is called as soon as the asset is loaded. If the asset is already loaded the callback is called straight away.

#### 매개변수

- `callback`: `AssetReadyCallback` - The function called when the asset is ready. Passed
- `scope` (선택사항): `object` - Scope object to use when calling the callback.

#### 예제

```javascript
const asset = app.assets.find("My Asset");
asset.ready((asset) => {
// asset loaded
});
app.assets.load(asset);
```

### unload()

Destroys the associated resource and marks asset as unloaded.

#### 예제

```javascript
const asset = app.assets.find("My Asset");
asset.unload();
// asset.resource is null
```

## 정적 속성

### EVENT_LOAD

### EVENT_UNLOAD

Fired just before the asset unloads the resource. This allows for the opportunity to prepare for an asset that will be unloaded. E.g. Changing the texture of a model to a default before the one it was using is unloaded.

### EVENT_REMOVE

Fired when the asset is removed from the asset registry.

### EVENT_ERROR

Fired if the asset encounters an error while loading.

### EVENT_CHANGE

Fired when one of the asset properties `file`, `data`, `resource` or `resources` is changed.

### EVENT_PROGRESS

Fired when the asset's stream download progresses. Please note: - only gsplat assets current emit this event - totalBytes may not be reliable as it is based on the content-length header of the response

### EVENT_ADDLOCALIZED

Fired when we add a new localized asset id to the asset.

### EVENT_REMOVELOCALIZED

Fired when we remove a localized asset id from the asset.

