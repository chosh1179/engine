# GSplatIntervalTexture

## 속성

### device

**타입:** `GraphicsDevice`

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device

### getShader()

Creates shader for GPU-based intervals texture generation

### createTexture()

Creates a texture with specified parameters

### update()

Updates the intervals texture based on provided intervals array

#### 매개변수

- `intervals`: `number[]` - Array of intervals (start, end pairs)

#### 반환

`number`: The number of active splats

