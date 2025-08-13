# TransformGizmo

**카테고리:** Gizmo

## 메서드

### 생성자

#### 매개변수

- `camera`: `CameraComponent` - The camera component.
- `layer`: `Layer` - The render layer.

#### 예제

```javascript
const gizmo = new pc.TransformGizmo(camera, layer);
gizmo.on('transform:start', () => {
console.log('Transformation started');
});
```

```javascript
const gizmo = new pc.TransformGizmo(camera, layer);
gizmo.on('transform:move', (pointDelta, angleDelta) => {
console.log('Transformation moved by ${pointDelta} (angle: ${angleDelta})');
});
```

```javascript
const gizmo = new pc.TransformGizmo(camera, layer);
gizmo.on('transform:end', () => {
console.log('Transformation ended');
});
```

```javascript
const gizmo = new pc.TransformGizmo(camera, layer);
```

### _colorSemi()

Sets whether shading are enabled. Defaults to true.

#### 매개변수

- `color`: `Color` - The color to set.

#### 반환

`Color`: - The color with alpha applied.

### _updateAxisColor()

#### 매개변수

- `axis`: `string` - The axis to update.
- `value`: `any` - The value to set.

### _getAxis()

#### 매개변수

- `meshInstance` (선택사항): `MeshInstance` - The mesh instance.

#### 반환

`string`: - The axis.

### _getIsPlane()

#### 매개변수

- `meshInstance` (선택사항): `MeshInstance` - The mesh instance.

#### 반환

`boolean`: - Whether the mesh instance is a plane.

### _hover()

#### 매개변수

- `meshInstance` (선택사항): `MeshInstance` - The mesh instance.

### _createRay()

#### 매개변수

- `mouseWPos`: `Vec3` - The mouse world position.

#### 반환

`Ray`: - The ray.

### _createPlane()

#### 매개변수

- `axis`: `string` - The axis to create the plane for.
- `isFacing`: `boolean` - Whether the axis is facing the camera.
- `isLine`: `boolean` - Whether the axis is a line.

#### 반환

`Plane`: - The plane.

### _dirFromAxis()

#### 매개변수

- `axis`: `string` - The axis
- `dir`: `Vec3` - The direction

#### 반환

`Vec3`: - The direction

### _projectToAxis()

#### 매개변수

- `point`: `Vec3` - The point to project.
- `axis`: `string` - The axis to project to.

### _screenToPoint()

#### 매개변수

- `x`: `number` - The x coordinate.
- `y`: `number` - The y coordinate.
- `isFacing`: `boolean` - Whether the axis is facing the camera.
- `isLine`: `boolean` - Whether the axis is a line.

#### 반환

`Vec3`: - The point.

### _drawGuideLines()

### _drawSpanLine()

#### 매개변수

- `pos`: `Vec3` - The position.
- `rot`: `Quat` - The rotation.
- `axis`: `string` - The axis.

### _createTransform()

### enableShape()

Set the shape to be enabled or disabled.

#### 매개변수

- `shapeAxis`: `string` - The shape axis. Can be:
- `enabled`: `boolean` - The enabled state of shape.

### isShapeEnabled()

Get the enabled state of the shape.

#### 매개변수

- `shapeAxis`: `string` - The shape axis. Can be:

#### 반환

`boolean`: - Then enabled state of the shape

### prerender()

### destroy()

## 정적 속성

### EVENT_TRANSFORMSTART

### EVENT_TRANSFORMMOVE

Fired during the transformation.

### EVENT_TRANSFORMEND

Fired when when the transformation has ended.

