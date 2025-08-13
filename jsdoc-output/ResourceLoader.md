# ResourceLoader

## 메서드

### 생성자

#### 매개변수

- `err`: `string|null` - The error message in the case where the load fails.
- `resource` (선택사항): `any` - The resource that has been successfully loaded.
- `app`: `AppBase` - The application.

#### 반환

`void`: */

### addHandler()

Add a {@link ResourceHandler} for a resource type. Handler should support at least `load()` and `open()`. Handlers can optionally support patch(asset, assets) to handle dependencies on other assets.

#### 매개변수

- `type`: `string` - The name of the resource type that the handler will be registered
- `handler`: `ResourceHandler` - An instance of a resource handler

#### 예제

```javascript
const loader = new ResourceLoader();
loader.addHandler("json", new pc.JsonHandler());
```

### removeHandler()

Remove a {@link ResourceHandler} for a resource type.

#### 매개변수

- `type`: `string` - The name of the type that the handler will be removed.

### getHandler()

Get a {@link ResourceHandler} for a resource type.

#### 매개변수

- `type`: `string` - The name of the resource type that the handler is registered with.

#### 반환

`ResourceHandler|undefined`: The registered handler, or

### load()

Make a request for a resource from a remote URL. Parse the returned data using the handler for the specified type. When loaded and parsed, use the callback to return an instance of the resource.

#### 매개변수

- `url`: `string` - The URL of the resource to load.
- `type`: `string` - The type of resource expected.
- `callback`: `ResourceLoaderCallback` - The callback used when the resource is loaded or
- `asset` (선택사항): `Asset` - Optional asset that is passed into
- `options` (선택사항): `object` - Additional options for loading.
- `options.bundlesIgnore` (선택사항): `boolean` - If set to true, then asset will not try to load
- `options.bundlesFilter` (선택사항): `BundlesFilterCallback` - A callback that will be called

#### 예제

```javascript
app.loader.load("../path/to/texture.png", "texture", function (err, texture) {
// use texture here
});
```

### open()

Convert raw resource data into a resource instance. E.g. Take 3D model format JSON and return a {@link Model}.

#### 매개변수

- `type`: `string` - The type of resource.
- `data`: `*` - The raw resource data.

#### 반환

`*`: The parsed resource data.

### patch()

Perform any operations on a resource, that requires a dependency on its asset data or any other asset data.

#### 매개변수

- `asset`: `Asset` - The asset to patch.
- `assets`: `AssetRegistry` - The asset registry.

### clearCache()

Remove resource from cache.

#### 매개변수

- `url`: `string` - The URL of the resource.
- `type`: `string` - The type of resource.

### getFromCache()

Check cache for resource from a URL. If present, return the cached value.

#### 매개변수

- `url`: `string` - The URL of the resource to get from the cache.
- `type`: `string` - The type of the resource.

#### 반환

`*`: The resource loaded from the cache.

### enableRetry()

Enables retrying of failed requests when loading assets.

#### 매개변수

- `maxRetries`: `number` - The maximum number of times to retry loading an asset. Defaults

### disableRetry()

Disables retrying of failed requests when loading assets.

### destroy()

Destroys the resource loader.

