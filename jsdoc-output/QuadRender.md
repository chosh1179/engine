# QuadRender

**카테고리:** Graphics

## 속성

### uniformBuffer

**타입:** `UniformBuffer`

### bindGroup

**타입:** `BindGroup`

## 메서드

### 생성자

#### 매개변수

- `shader`: `Shader` - The shader to be used to render the quad.

### destroy()

Destroys the resources associated with this instance.

### render()

Renders the quad. If the viewport is provided, the original viewport and scissor is restored after the rendering.

#### 매개변수

- `viewport` (선택사항): `Vec4` - The viewport rectangle of the quad, in pixels. The viewport is
- `scissor` (선택사항): `Vec4` - The scissor rectangle of the quad, in pixels. Used only if the

