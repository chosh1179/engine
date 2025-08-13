# CoreExporter

**카테고리:** Exporter

## 메서드

### textureToCanvas()

#### 매개변수

- `texture`: `Texture` - The source texture to be converted.
- `options`: `object` - Object for passing optional arguments.
- `options.color` (선택사항): `Color` - The tint color to modify the texture with.
- `options.maxTextureSize` (선택사항): `number` - Maximum texture size. Texture is resized if over the size.

#### 반환

`Promise<HTMLCanvasElement>|Promise<undefined>`: - The canvas element containing the image.

