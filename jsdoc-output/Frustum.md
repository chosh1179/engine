# Frustum

**카테고리:** Math

## 메서드

### 생성자

#### 예제

```javascript
const frustum = new pc.Frustum();
```

### clone()

Returns a clone of the specified frustum.

#### 반환

`Frustum`: A duplicate frustum.

#### 예제

```javascript
const frustum = new pc.Frustum();
const clone = frustum.clone();
```

### copy()

Copies the contents of a source frustum to a destination frustum.

#### 매개변수

- `src`: `Frustum` - A source frustum to copy to the destination frustum.

#### 반환

`Frustum`: Self for chaining.

#### 예제

```javascript
const src = entity.camera.frustum;
const dst = new pc.Frustum();
dst.copy(src);
```

### setFromMat4()

Updates the frustum shape based on the supplied 4x4 matrix.

#### 매개변수

- `matrix`: `Mat4` - The matrix describing the shape of the frustum.

#### 예제

```javascript
// Create a perspective projection matrix
const projection = pc.Mat4();
projection.setPerspective(45, 16 / 9, 1, 1000);

// Create a frustum shape that is represented by the matrix
const frustum = new pc.Frustum();
frustum.setFromMat4(projection);
```

### containsPoint()

Tests whether a point is inside the frustum. Note that points lying in a frustum plane are considered to be outside the frustum.

#### 매개변수

- `point`: `Vec3` - The point to test.

#### 반환

`boolean`: True if the point is inside the frustum, false otherwise.

### containsSphere()

Tests whether a bounding sphere intersects the frustum. If the sphere is outside the frustum, zero is returned. If the sphere intersects the frustum, 1 is returned. If the sphere is completely inside the frustum, 2 is returned. Note that a sphere touching a frustum plane from the outside is considered to be outside the frustum.

#### 매개변수

- `sphere`: `BoundingSphere` - The sphere to test.

#### 반환

`number`: 0 if the bounding sphere is outside the frustum, 1 if it intersects the

