# TextureParser

## 메서드

### load()

#### 매개변수

- `url`: `object` - The URL of the resource to load.
- `url.load`: `string` - The URL to use for loading the resource.
- `url.original`: `string` - The original URL useful for identifying the resource type.
- `callback`: `ResourceHandlerCallback` - The callback used when the resource is loaded or
- `asset` (선택사항): `Asset` - Optional asset that is passed by ResourceLoader.

### open()

Convert raw resource data into a {@link Texture}.

#### 매개변수

- `url`: `string` - The URL of the resource to open.
- `data`: `*` - The raw resource data passed by callback from {@link ResourceHandler#load}.
- `device`: `GraphicsDevice` - The graphics device.

#### 반환

`Texture`: The parsed resource data.

