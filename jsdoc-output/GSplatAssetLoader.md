# GSplatAssetLoader

**카테고리:** Asset

## 속성

### _registry

**타입:** `Map<string, Asset>`

## 메서드

### 생성자

#### 매개변수

- `registry`: `AssetRegistry` - The asset registry to use for loading assets.

### load()

Initiates loading of a gsplat asset. This is a fire-and-forget operation that starts the loading process. Use getResource() later to check if the asset has finished loading.

#### 매개변수

- `url`: `string` - The URL of the gsplat file to load.

### unload()

Unloads an asset that was previously loaded by this loader. The asset resource will be destroyed and freed from memory.

#### 매개변수

- `url`: `string` - The URL of the asset to unload.

### getResource()

Gets the resource for a given URL if it has been loaded by this loader. Use this when you just need the loaded resource data.

#### 매개변수

- `url`: `string` - The URL of the asset to retrieve the resource from.

#### 반환

`object|undefined`: The loaded resource if found and loaded, undefined otherwise.

