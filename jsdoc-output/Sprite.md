# Sprite

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device of the application.
- `options` (선택사항): `object` - Options for creating the Sprite.
- `options.pixelsPerUnit` (선택사항): `number` - The number of pixels that map to one PlayCanvas
- `options.renderMode` (선택사항): `number` - The rendering mode of the sprite. Can be:
- `options.atlas` (선택사항): `TextureAtlas` - The texture atlas. Defaults to null.
- `options.frameKeys` (선택사항): `string[]` - The keys of the frames in the sprite atlas that this

### destroy()

Sets the keys of the frames in the sprite atlas that this sprite is using.

