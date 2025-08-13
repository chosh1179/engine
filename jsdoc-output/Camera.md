# Camera

## 메서드

### _storeShaderMatrices()

### clone()

True if the camera clears the full render target. (viewport / scissor are full size) / Creates a duplicate of the camera.

#### 반환

`Camera`: A cloned Camera.

### copy()

Copies one camera to another.

#### 매개변수

- `other`: `Camera` - Camera to copy.

#### 반환

`Camera`: Self for chaining.

### worldToScreen()

Convert a point from 3D world space to 2D canvas pixel space based on the camera's rect.

#### 매개변수

- `worldCoord`: `Vec3` - The world space coordinate to transform.
- `cw`: `number` - The width of PlayCanvas' canvas element.
- `ch`: `number` - The height of PlayCanvas' canvas element.
- `screenCoord` (선택사항): `Vec3` - 3D vector to receive screen coordinate result.

#### 반환

`Vec3`: The screen space coordinate.

### screenToWorld()

Convert a point from 2D canvas pixel space to 3D world space based on the camera's rect.

#### 매개변수

- `x`: `number` - X coordinate on PlayCanvas' canvas element.
- `y`: `number` - Y coordinate on PlayCanvas' canvas element.
- `z`: `number` - The distance from the camera in world space to create the new point.
- `cw`: `number` - The width of PlayCanvas' canvas element.
- `ch`: `number` - The height of PlayCanvas' canvas element.
- `worldCoord` (선택사항): `Vec3` - 3D vector to receive world coordinate result.

#### 반환

`Vec3`: The world space coordinate.

### getFrustumCorners()

Returns an array of corners of the frustum of the camera in the local coordinate system of the camera.

#### 매개변수

- `near` (선택사항): `number` - Near distance for the frustum points. Defaults to the near clip distance of the camera.
- `far` (선택사항): `number` - Far distance for the frustum points. Defaults to the far clip distance of the camera.

#### 반환

`Vec3[]`: - An array of corners, using a global storage space.

### setXrProperties()

Sets XR camera properties that should be derived physical camera in {@link XrManager}.

#### 매개변수

- `properties` (선택사항): `object` - Properties object.
- `properties.aspectRatio` (선택사항): `number` - Aspect ratio.
- `properties.farClip` (선택사항): `number` - Far clip.
- `properties.fov` (선택사항): `number` - Field of view.
- `properties.horizontalFov` (선택사항): `boolean` - Enable horizontal field of view.
- `properties.nearClip` (선택사항): `number` - Near clip.

