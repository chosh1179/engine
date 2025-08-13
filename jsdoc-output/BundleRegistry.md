# BundleRegistry

## 메서드

### 생성자

#### 매개변수

- `assets`: `AssetRegistry` - The asset registry.

### _onAssetAdd()

Called when asset is added to AssetRegistry.

#### 매개변수

- `asset`: `Asset` - The asset that has been added.

### listBundlesForAsset()

Lists all of the available bundles that reference the specified asset.

#### 매개변수

- `asset`: `Asset` - The asset to search by.

#### 반환

`Asset[]|null`: An array of bundle assets or null if the

### list()

Lists all bundle assets.

#### 반환

`Asset[]`: An array of bundle assets.

### hasUrl()

Returns true if there is a bundle that contains the specified URL.

#### 매개변수

- `url`: `string` - The url.

#### 반환

`boolean`: True or false.

### urlIsLoadedOrLoading()

Returns true if there is a bundle that contains the specified URL and that bundle is either loaded or currently being loaded.

#### 매개변수

- `url`: `string` - The url.

#### 반환

`boolean`: True or false.

### loadUrl()

Loads the specified file URL from a bundle that is either loaded or currently being loaded.

#### 매개변수

- `url`: `string` - The URL. Make sure you are using a relative URL that does not contain
- `callback`: `Function` - The callback is called when the file has been loaded or if an

#### 예제

```javascript
const url = asset.getFileUrl().split('?')[0]; // get normalized asset URL
this.app.bundles.loadFile(url, function (err, data) {
// do something with the data
});
```

### destroy()

Destroys the registry, and releases its resources. Does not unload bundle assets as these should be unloaded by the {@link AssetRegistry}.

