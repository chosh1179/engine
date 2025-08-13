# AssetReference

**카테고리:** Asset

## 메서드

### 생성자

#### 매개변수

- `propertyName`: `string` - The name of the property that the asset is stored under,
- `parent`: `Asset|object` - The parent object that contains the asset reference, passed
- `registry`: `AssetRegistry` - The asset registry that stores all assets.
- `callbacks`: `object` - A set of functions called when the asset state changes: load,
- `callbacks.load` (선택사항): `object` - The function called when the asset loads
- `callbacks.add` (선택사항): `object` - The function called when the asset is added to the
- `callbacks.remove` (선택사항): `object` - The function called when the asset is remove from the
- `callbacks.unload` (선택사항): `object` - The function called when the asset is unloaded
- `scope` (선택사항): `object` - The scope to call the callbacks in.

#### 예제

```javascript
const reference = new pc.AssetReference('textureAsset', this, this.app.assets, {
load: this.onTextureAssetLoad,
add: this.onTextureAssetAdd,
remove: this.onTextureAssetRemove
}, this);
reference.id = this.textureAsset.id;
```

