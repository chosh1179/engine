# RotateGizmo

**카테고리:** Gizmo

## 메서드

### 생성자

#### 매개변수

- `camera`: `CameraComponent` - The camera component.
- `layer`: `Layer` - The layer responsible for rendering the gizmo.

#### 예제

```javascript
const gizmo = new pc.RotateGizmo(camera, layer);
```

### _setDiskProp()

Sets the XYZ tube radius.

#### 매개변수

- `prop`: `string` - The property.
- `value`: `any` - The value.

### _storeGuidePoints()

### _updateGuidePoints()

#### 매개변수

- `angleDelta`: `number` - The angle delta.

### _drawGuideAngleLine()

#### 매개변수

- `pos`: `Vec3` - The position.
- `axis`: `string` - The axis.
- `point`: `Vec3` - The point.
- `color` (선택사항): `Color` - The color.

### _getLookAtEulerAngles()

#### 매개변수

- `position`: `Vec3` - The position.

#### 반환

`Vec3`: The look at euler angles.

### _shapesLookAtCamera()

### _drag()

#### 매개변수

- `state`: `boolean` - The state.

### _storeNodeRotations()

### _setNodeRotations()

#### 매개변수

- `axis`: `string` - The axis.
- `angleDelta`: `number` - The angle delta.

### _screenToPoint()

#### 매개변수

- `x`: `number` - The x coordinate.
- `y`: `number` - The y coordinate.

#### 반환

`Vec3`: The point in world space.

### _calculateAngle()

#### 매개변수

- `point`: `Vec3` - The point.
- `x`: `number` - The x coordinate.
- `y`: `number` - The y coordinate.

#### 반환

`number`: The angle.

### prerender()

