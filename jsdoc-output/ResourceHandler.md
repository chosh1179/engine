# ResourceHandler

## 속성

### _app

**타입:** `string`

## 메서드

### 생성자

#### 매개변수

- `err`: `string|null` - The error message in the case where the load fails.
- `response` (선택사항): `any` - The raw data that has been successfully loaded.
- `app`: `AppBase` - The running {@link AppBase}.
- `handlerType`: `string` - The type of the resource the handler handles.

#### 반환

`void`: */

### load()

Sets the number of times to retry a failed request for the resource.

#### 매개변수

- `url`: `string|object` - Either the URL of the resource to load or a structure
- `url.load` (선택사항): `string` - The URL to be used for loading the resource.
- `url.original` (선택사항): `string` - The original URL to be used for identifying the resource
- `callback`: `ResourceHandlerCallback` - The callback used when the resource is loaded or
- `asset` (선택사항): `Asset` - Optional asset that is passed by ResourceLoader.

### open()

The open function is passed the raw resource data. The handler can then process the data into a format that can be used at runtime. The base implementation simply returns the data.

#### 매개변수

- `url`: `string` - The URL of the resource to open.
- `data`: `*` - The raw resource data passed by callback from {@link ResourceHandler#load}.
- `asset` (선택사항): `Asset` - Optional asset that is passed by ResourceLoader.

#### 반환

`*`: The parsed resource data.

### patch()

The patch function performs any operations on a resource that requires a dependency on its asset data or any other asset data. The base implementation does nothing.

#### 매개변수

- `asset`: `Asset` - The asset to patch.
- `assets`: `AssetRegistry` - The asset registry.

