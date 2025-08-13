# GSplatInfo

## 속성

### device

**타입:** `GraphicsDevice`

### renderState

**타입:** `GSplatState`

The state of the splat currently used for rendering. This matches the work buffer.

### material

**타입:** `GSplatState|null`

The state of the splat currently used for sorting. When the sorting is done, this state will become the render state. This is where the next render state is prepared, but it's not used until we get back the sorting data.

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `resource`: `GSplatResource` - The splat resource.
- `placement`: `GSplatPlacement` - The placement of the splat.

