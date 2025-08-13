# ScaleGizmo

**카테고리:** Gizmo

## 메서드

### 생성자

#### 매개변수

- `camera`: `CameraComponent` - The camera component.
- `layer`: `Layer` - The layer responsible for rendering the gizmo.

#### 예제

```javascript
const gizmo = new pc.ScaleGizmo(camera, layer);
```

### _setArrowProp()

Sets the uniform scaling state for planes.

#### 매개변수

- `prop`: `string` - The property name.
- `value`: `any` - The property value.

### _setPlaneProp()

#### 매개변수

- `prop`: `string` - The property name.
- `value`: `any` - The property value.

### _shapesLookAtCamera()

### _storeNodeScales()

### _setNodeScales()

#### 매개변수

- `pointDelta`: `Vec3` - The point delta.

### _screenToPoint()

#### 매개변수

- `x`: `number` - The x coordinate.
- `y`: `number` - The y coordinate.

#### 반환

`Vec3`: The point in world space.

### prerender()

