# PostEffect

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device of the application.

### render()

The graphics device of the application.

#### 매개변수

- `inputTarget`: `RenderTarget` - The input render target.
- `outputTarget`: `RenderTarget` - The output render target. If null then this will be the
- `rect` (선택사항): `Vec4` - The rect of the current camera. If not specified, it will default to

### drawQuad()

Draw a screen-space rectangle in a render target, using a specified shader.

#### 매개변수

- `target`: `RenderTarget|null` - The output render target.
- `shader`: `Shader` - The shader to be used for drawing the rectangle.
- `rect` (선택사항): `Vec4` - The normalized screen-space position (rect.x, rect.y) and size (rect.z,

## 정적 속성

### quadVertexShader

**타입:** `GraphicsDevice`

