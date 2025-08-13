# AssetListLoader

**카테고리:** Asset

## 메서드

### 생성자

#### 매개변수

- `assetList`: `Asset[]|number[]` - An array of {@link Asset} objects to load or an array
- `assetRegistry`: `AssetRegistry` - The application's asset registry.

#### 예제

```javascript
const assetListLoader = new pc.AssetListLoader([
new pc.Asset("texture1", "texture", { url: 'http://example.com/my/assets/here/texture1.png') }),
new pc.Asset("texture2", "texture", { url: 'http://example.com/my/assets/here/texture2.png') })
], app.assets);
```

### destroy()

Removes all references to this asset list loader.

### load()

Start loading asset list and call `done()` when all assets have loaded or failed to load.

#### 매개변수

- `done`: `Function` - Callback called when all assets in the list are loaded. Passed
- `scope` (선택사항): `object` - Scope to use when calling callback.

### ready()

Sets a callback which will be called when all assets in the list have been loaded.

#### 매개변수

- `done`: `Function` - Callback called when all assets in the list are loaded.
- `scope` (선택사항): `object` - Scope to use when calling callback.

