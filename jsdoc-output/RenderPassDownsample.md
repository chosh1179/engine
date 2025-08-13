# RenderPassDownsample

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `sourceTexture`: `Texture` - The source texture to downsample.
- `options` (선택사항): `object` - The options for the render pass.
- `options.boxFilter` (선택사항): `boolean` - Whether to use a box filter for downsampling.
- `options.premultiplyTexture` (선택사항): `Texture|null` - The texture to premultiply the source texture
- `options.premultiplySrcChannel` (선택사항): `string` - The source channel to premultiply.
- `options.removeInvalid` (선택사항): `boolean` - Whether to remove invalid pixels from the output.

