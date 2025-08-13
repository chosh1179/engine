# GSplatResourceBase

## 속성

### device

**타입:** `GraphicsDevice`

## 메서드

### evalTextureSize()

#### 매개변수

- `count`: `number` - Number of gaussians.

#### 반환

`Vec2`: Returns a Vec2 object representing the size of the texture.

### createTexture()

Creates a new texture with the specified parameters.

#### 매개변수

- `name`: `string` - The name of the texture to be created.
- `format`: `number` - The pixel format of the texture.
- `size`: `Vec2` - The size of the texture in a Vec2 object, containing width (x) and height (y).
- `data` (선택사항): `Uint8Array|Uint16Array|Uint32Array` - The initial data to fill the texture with.

#### 반환

`Texture`: The created texture instance.

