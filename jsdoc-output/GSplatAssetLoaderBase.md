# GSplatAssetLoaderBase

**카테고리:** Asset

Base class for GSplat asset loaders. This provides the interface that all GSplat asset loaders must implement.

## 메서드

### load()

Base class for GSplat asset loaders. This provides the interface that all GSplat asset loaders must implement.

#### 매개변수

- `url`: `string` - The URL of the gsplat file to load.

### unload()

Unloads an asset that was previously loaded by this loader.

#### 매개변수

- `url`: `string` - The URL of the asset to unload.

### getResource()

Gets the resource for a given URL if it has been loaded by this loader.

#### 매개변수

- `url`: `string` - The URL of the asset to retrieve the resource from.

#### 반환

`object|undefined`: The loaded resource if found and loaded, undefined otherwise.

