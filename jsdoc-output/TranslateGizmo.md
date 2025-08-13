# TranslateGizmo

**카테고리:** Gizmo

## 메서드

### 생성자

#### 매개변수

- `camera`: `CameraComponent` - The camera component.
- `layer`: `Layer` - The layer responsible for rendering the gizmo.

#### 예제

```javascript
const gizmo = new pc.TranslateGizmo(camera, layer);
```

### _setArrowProp()

Sets the axis gap.

#### 매개변수

- `prop`: `string` - The property to set.
- `value`: `any` - The value to set.

### _setPlaneProp()

#### 매개변수

- `prop`: `string` - The property to set.
- `value`: `any` - The value to set.

### _shapesLookAtCamera()

### _storeNodePositions()

### _setNodePositions()

#### 매개변수

- `pointDelta`: `Vec3` - The delta to apply to the node positions.

### _screenToPoint()

#### 매개변수

- `x`: `number` - The x coordinate.
- `y`: `number` - The y coordinate.

#### 반환

`Vec3`: The point in world space.

### prerender()

