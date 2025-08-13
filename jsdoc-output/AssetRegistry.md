# AssetRegistry

**카테고리:** Asset

## 속성

### _loader

**타입:** `Set<Asset>`

## 메서드

### 생성자

#### 매개변수

- `asset`: `Asset` - The current asset to filter.
- `err`: `string|null` - The error message is null if no errors were encountered.
- `asset` (선택사항): `Asset` - The loaded asset if no errors were encountered.
- `bundles`: `Asset[]` - List of bundle assets which contain the asset.
- `asset`: `Asset` - The asset that was removed.
- `loader`: `ResourceLoader` - The ResourceLoader used to load the asset files.

#### 반환

`boolean`: Return `true` to include asset to result list.

#### 예제

```javascript
app.assets.on('load', (asset) => {
console.log(`Asset loaded: ${asset.name}`);
});
```

```javascript
const id = 123456;
const asset = app.assets.get(id);
app.assets.on('load:' + id, (asset) => {
console.log(`Asset loaded: ${asset.name}`);
});
app.assets.load(asset);
```

```javascript
const id = 123456;
const asset = app.assets.get(id);
app.assets.on('load:url:' + asset.file.url, (asset) => {
console.log(`Asset loaded: ${asset.name}`);
});
app.assets.load(asset);
```

```javascript
app.assets.on('add', (asset) => {
console.log(`Asset added: ${asset.name}`);
});
```

```javascript
const id = 123456;
app.assets.on('add:' + id, (asset) => {
console.log(`Asset added: ${asset.name}`);
});
```

```javascript
const id = 123456;
const asset = app.assets.get(id);
app.assets.on('add:url:' + asset.file.url, (asset) => {
console.log(`Asset added: ${asset.name}`);
});
```

```javascript
app.assets.on('remove', (asset) => {
console.log(`Asset removed: ${asset.name}`);
});
```

```javascript
const id = 123456;
app.assets.on('remove:' + id, (asset) => {
console.log(`Asset removed: ${asset.name}`);
});
```

```javascript
const id = 123456;
const asset = app.assets.get(id);
app.assets.on('remove:url:' + asset.file.url, (asset) => {
console.log(`Asset removed: ${asset.name}`);
});
```

```javascript
const id = 123456;
const asset = app.assets.get(id);
app.assets.on('error', (err, asset) => {
console.error(err);
});
app.assets.load(asset);
```

```javascript
const id = 123456;
const asset = app.assets.get(id);
app.assets.on('error:' + id, (err, asset) => {
console.error(err);
});
app.assets.load(asset);
```

### list()

Create a filtered list of assets from the registry.

#### 매개변수

- `filters` (선택사항): `object` - Filter options.
- `filters.preload` (선택사항): `boolean` - Filter by preload setting.

#### 반환

`Asset[]`: The filtered list of assets.

### add()

Add an asset to the registry.

#### 매개변수

- `asset`: `Asset` - The asset to add.

#### 예제

```javascript
const asset = new pc.Asset("My Asset", "texture", {
url: "../path/to/image.jpg"
});
app.assets.add(asset);
```

### remove()

Remove an asset from the registry.

#### 매개변수

- `asset`: `Asset` - The asset to remove.

#### 반환

`boolean`: True if the asset was successfully removed and false otherwise.

#### 예제

```javascript
const asset = app.assets.get(100);
app.assets.remove(asset);
```

### get()

Retrieve an asset from the registry by its id field.

#### 매개변수

- `id`: `number` - The id of the asset to get.

#### 반환

`Asset|undefined`: The asset.

#### 예제

```javascript
const asset = app.assets.get(100);
```

### getByUrl()

Retrieve an asset from the registry by its file's URL field.

#### 매개변수

- `url`: `string` - The url of the asset to get.

#### 반환

`Asset|undefined`: The asset.

#### 예제

```javascript
const asset = app.assets.getByUrl("../path/to/image.jpg");
```

### load()

Load the asset's file from a remote source. Listen for `load` events on the asset to find out when it is loaded.

#### 매개변수

- `asset`: `Asset` - The asset to load.
- `options` (선택사항): `object` - Options for asset loading.
- `options.bundlesIgnore` (선택사항): `boolean` - If set to true, then asset will not try to load
- `options.force` (선택사항): `boolean` - If set to true, then the check of asset being loaded or
- `options.bundlesFilter` (선택사항): `BundlesFilterCallback` - A callback that will be called

#### 예제

```javascript
// load some assets
const assetsToLoad = [
app.assets.find("My Asset"),
app.assets.find("Another Asset")
];
let count = 0;
assetsToLoad.forEach((assetToLoad) => {
assetToLoad.ready((asset) => {
count++;
if (count === assetsToLoad.length) {
// done
}
});
app.assets.load(assetToLoad);
});
```

### loadFromUrl()

Use this to load and create an asset if you don't have assets created. Usually you would only use this if you are not integrated with the PlayCanvas Editor.

#### 매개변수

- `url`: `string` - The url to load.
- `type`: `string` - The type of asset to load.
- `callback`: `LoadAssetCallback` - Function called when asset is loaded, passed (err,

#### 예제

```javascript
app.assets.loadFromUrl("../path/to/texture.jpg", "texture", function (err, asset) {
const texture = asset.resource;
});
```

### loadFromUrlAndFilename()

Use this to load and create an asset when both the URL and filename are required. For example, use this function when loading BLOB assets, where the URL does not adequately identify the file.

#### 매개변수

- `url`: `string` - The url to load.
- `filename`: `string` - The filename of the asset to load.
- `type`: `string` - The type of asset to load.
- `callback`: `LoadAssetCallback` - Function called when asset is loaded, passed (err,

#### 예제

```javascript
const file = magicallyObtainAFile();
app.assets.loadFromUrlAndFilename(URL.createObjectURL(file), "texture.png", "texture", function (err, asset) {
const texture = asset.resource;
});
```

### findByTag()

Return all Assets that satisfy the search query. Query can be simply a string, or comma separated strings, to have inclusive results of assets that match at least one query. A query that consists of an array of tags can be used to match assets that have each tag of array.

#### 매개변수

- `query`: `...*` - Name of a tag or array of tags.

#### 반환

`Asset[]`: A list of all Assets matched query.

#### 예제

```javascript
const assets = app.assets.findByTag("level-1");
// returns all assets that tagged by `level-1`
```

```javascript
const assets = app.assets.findByTag("level-1", "level-2");
// returns all assets that tagged by `level-1` OR `level-2`
```

```javascript
const assets = app.assets.findByTag(["level-1", "monster"]);
// returns all assets that tagged by `level-1` AND `monster`
```

```javascript
const assets = app.assets.findByTag(["level-1", "monster"], ["level-2", "monster"]);
// returns all assets that tagged by (`level-1` AND `monster`) OR (`level-2` AND `monster`)
```

### filter()

Return all Assets that satisfy a filter callback.

#### 매개변수

- `callback`: `FilterAssetCallback` - The callback function that is used to filter assets.

#### 반환

`Asset[]`: A list of all Assets found.

#### 예제

```javascript
const assets = app.assets.filter(asset => asset.name.includes('monster'));
console.log(`Found ${assets.length} assets with a name containing 'monster'`);
```

### find()

Return the first Asset with the specified name and type found in the registry.

#### 매개변수

- `name`: `string` - The name of the Asset to find.
- `type` (선택사항): `string` - The type of the Asset to find.

#### 반환

`Asset|null`: A single Asset or null if no Asset is found.

#### 예제

```javascript
const asset = app.assets.find("myTextureAsset", "texture");
```

### findAll()

Return all Assets with the specified name and type found in the registry.

#### 매개변수

- `name`: `string` - The name of the Assets to find.
- `type` (선택사항): `string` - The type of the Assets to find.

#### 반환

`Asset[]`: A list of all Assets found.

#### 예제

```javascript
const assets = app.assets.findAll('brick', 'texture');
console.log(`Found ${assets.length} texture assets named 'brick'`);
```

## 정적 속성

### EVENT_LOAD

### EVENT_ADD

Fired when an asset is added to the registry. This event is available in three forms. They are as follows: 1. `add` - Fired when any asset is added to the registry. 2. `add:[id]` - Fired when an asset is added to the registry, where `[id]` is the unique id of the asset. 3. `add:url:[url]` - Fired when an asset is added to the registry and matches the URL `[url]`, where `[url]` is the URL of the asset.

### EVENT_REMOVE

Fired when an asset is removed from the registry. This event is available in three forms. They are as follows: 1. `remove` - Fired when any asset is removed from the registry. 2. `remove:[id]` - Fired when an asset is removed from the registry, where `[id]` is the unique id of the asset. 3. `remove:url:[url]` - Fired when an asset is removed from the registry and matches the URL `[url]`, where `[url]` is the URL of the asset.

### EVENT_ERROR

Fired when an error occurs during asset loading. This event is available in two forms. They are as follows: 1. `error` - Fired when any asset reports an error in loading. 2. `error:[id]` - Fired when an asset reports an error in loading, where `[id]` is the unique id of the asset.

