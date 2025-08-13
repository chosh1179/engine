# WebglTexture

## 메서드

### upload()

#### 매개변수

- `image`: `HTMLImageElement` - The image to downsample.
- `size`: `number` - The maximum allowed size of the image.
- `device`: `WebglGraphicsDevice` - The device.
- `texture`: `Texture` - The texture to update.

#### 반환

`HTMLImageElement|HTMLCanvasElement`: The downsampled image.

### uploadImmediate()

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `texture`: `Texture` - The texture.

