# GSplatResource

## 속성

### colorTexture

**타입:** `Texture`

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `gsplatData`: `GSplatData` - The splat data.

### evalTextureSize()

Evaluates the texture size needed to store a given number of elements. The function calculates a width and height that is close to a square that can contain 'count' elements.

#### 매개변수

- `count`: `number` - The number of elements to store in the texture.

#### 반환

`Vec2`: An instance of Vec2 representing the width and height of the texture.

### updateColorData()

Updates pixel data of this.colorTexture based on the supplied color components and opacity. Assumes that the texture is using an RGBA format where RGB are color components influenced by SH spherical harmonics and A is opacity after a sigmoid transformation.

#### 매개변수

- `gsplatData`: `GSplatData` - The source data

### updateTransformData()

#### 매개변수

- `gsplatData`: `GSplatData` - The source data

### updateSHData()

#### 매개변수

- `gsplatData`: `GSplatData` - The source data

