# Mat4

**카테고리:** Math

## 메서드

### 생성자

### add2()

Adds the specified 4x4 matrices together and stores the result in the current instance.

#### 매개변수

- `lhs`: `Mat4` - The 4x4 matrix used as the first operand of the addition.
- `rhs`: `Mat4` - The 4x4 matrix used as the second operand of the addition.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const m = new pc.Mat4();

m.add2(pc.Mat4.IDENTITY, pc.Mat4.ONE);

console.log("The result of the addition is: " + m.toString());
```

### add()

Adds the specified 4x4 matrix to the current instance.

#### 매개변수

- `rhs`: `Mat4` - The 4x4 matrix used as the second operand of the addition.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const m = new pc.Mat4();

m.add(pc.Mat4.ONE);

console.log("The result of the addition is: " + m.toString());
```

### clone()

Creates a duplicate of the specified matrix.

#### 반환

`this`: A duplicate matrix.

#### 예제

```javascript
const src = new pc.Mat4().setFromEulerAngles(10, 20, 30);
const dst = src.clone();
console.log("The two matrices are " + (src.equals(dst) ? "equal" : "different"));
```

### copy()

Copies the contents of a source 4x4 matrix to a destination 4x4 matrix.

#### 매개변수

- `rhs`: `Mat4` - A 4x4 matrix to be copied.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const src = new pc.Mat4().setFromEulerAngles(10, 20, 30);
const dst = new pc.Mat4();
dst.copy(src);
console.log("The two matrices are " + (src.equals(dst) ? "equal" : "different"));
```

### equals()

Reports whether two matrices are equal.

#### 매개변수

- `rhs`: `Mat4` - The other matrix.

#### 반환

`boolean`: True if the matrices are equal and false otherwise.

#### 예제

```javascript
const a = new pc.Mat4().setFromEulerAngles(10, 20, 30);
const b = new pc.Mat4();
console.log("The two matrices are " + (a.equals(b) ? "equal" : "different"));
```

### isIdentity()

Reports whether the specified matrix is the identity matrix.

#### 반환

`boolean`: True if the matrix is identity and false otherwise.

#### 예제

```javascript
const m = new pc.Mat4();
console.log("The matrix is " + (m.isIdentity() ? "identity" : "not identity"));
```

### mul2()

Multiplies the specified 4x4 matrices together and stores the result in the current instance.

#### 매개변수

- `lhs`: `Mat4` - The 4x4 matrix used as the first multiplicand of the operation.
- `rhs`: `Mat4` - The 4x4 matrix used as the second multiplicand of the operation.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Mat4().setFromEulerAngles(10, 20, 30);
const b = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);
const r = new pc.Mat4();

// r = a * b
r.mul2(a, b);

console.log("The result of the multiplication is: " + r.toString());
```

### mulAffine2()

Multiplies the specified 4x4 matrices together and stores the result in the current instance. This function assumes the matrices are affine transformation matrices, where the upper left 3x3 elements are a rotation matrix, and the bottom left 3 elements are translation. The rightmost column is assumed to be [0, 0, 0, 1]. The parameters are not verified to be in the expected format. This function is faster than general {@link Mat4#mul2}.

#### 매개변수

- `lhs`: `Mat4` - The affine transformation 4x4 matrix used as the first multiplicand of
- `rhs`: `Mat4` - The affine transformation 4x4 matrix used as the second multiplicand of

#### 반환

`Mat4`: Self for chaining.

### mul()

Multiplies the current instance by the specified 4x4 matrix.

#### 매개변수

- `rhs`: `Mat4` - The 4x4 matrix used as the second multiplicand of the operation.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Mat4().setFromEulerAngles(10, 20, 30);
const b = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);

// a = a * b
a.mul(b);

console.log("The result of the multiplication is: " + a.toString());
```

### transformPoint()

Transforms a 3-dimensional point by a 4x4 matrix.

#### 매개변수

- `vec`: `Vec3` - The 3-dimensional point to be transformed.
- `res` (선택사항): `Vec3` - An optional 3-dimensional point to receive the result of the

#### 반환

`Vec3`: The input point v transformed by the current instance.

#### 예제

```javascript
// Create a 3-dimensional point
const v = new pc.Vec3(1, 2, 3);

// Create a 4x4 rotation matrix
const m = new pc.Mat4().setFromEulerAngles(10, 20, 30);

const tv = m.transformPoint(v);
```

### transformVector()

Transforms a 3-dimensional vector by a 4x4 matrix.

#### 매개변수

- `vec`: `Vec3` - The 3-dimensional vector to be transformed.
- `res` (선택사항): `Vec3` - An optional 3-dimensional vector to receive the result of the

#### 반환

`Vec3`: The input vector v transformed by the current instance.

#### 예제

```javascript
// Create a 3-dimensional vector
const v = new pc.Vec3(1, 2, 3);

// Create a 4x4 rotation matrix
const m = new pc.Mat4().setFromEulerAngles(10, 20, 30);

const tv = m.transformVector(v);
```

### transformVec4()

Transforms a 4-dimensional vector by a 4x4 matrix.

#### 매개변수

- `vec`: `Vec4` - The 4-dimensional vector to be transformed.
- `res` (선택사항): `Vec4` - An optional 4-dimensional vector to receive the result of the

#### 반환

`Vec4`: The input vector v transformed by the current instance.

#### 예제

```javascript
// Create an input 4-dimensional vector
const v = new pc.Vec4(1, 2, 3, 4);

// Create an output 4-dimensional vector
const result = new pc.Vec4();

// Create a 4x4 rotation matrix
const m = new pc.Mat4().setFromEulerAngles(10, 20, 30);

m.transformVec4(v, result);
```

### setLookAt()

Sets the specified matrix to a viewing matrix derived from an eye point, a target point and an up vector. The matrix maps the target point to the negative z-axis and the eye point to the origin, so that when you use a typical projection matrix, the center of the scene maps to the center of the viewport. Similarly, the direction described by the up vector projected onto the viewing plane is mapped to the positive y-axis so that it points upward in the viewport. The up vector must not be parallel to the line of sight from the eye to the reference point.

#### 매개변수

- `position`: `Vec3` - 3-d vector holding view position.
- `target`: `Vec3` - 3-d vector holding reference point.
- `up`: `Vec3` - 3-d vector holding the up direction.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const position = new pc.Vec3(10, 10, 10);
const target = new pc.Vec3(0, 0, 0);
const up = new pc.Vec3(0, 1, 0);
const m = new pc.Mat4().setLookAt(position, target, up);
```

### setFrustum()

Sets the specified matrix to a perspective projection matrix. The function's parameters define the shape of a frustum.

#### 매개변수

- `left`: `number` - The x-coordinate for the left edge of the camera's projection plane
- `right`: `number` - The x-coordinate for the right edge of the camera's projection plane
- `bottom`: `number` - The y-coordinate for the bottom edge of the camera's projection
- `top`: `number` - The y-coordinate for the top edge of the camera's projection plane in
- `znear`: `number` - The near clip plane in eye coordinates.
- `zfar`: `number` - The far clip plane in eye coordinates.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 perspective projection matrix
const f = pc.Mat4().setFrustum(-2, 2, -1, 1, 1, 1000);
```

### setPerspective()

Sets the specified matrix to a perspective projection matrix. The function's parameters define the shape of a frustum.

#### 매개변수

- `fov`: `number` - The frustum's field of view in degrees. The fovIsHorizontal parameter
- `aspect`: `number` - The aspect ratio of the frustum's projection plane
- `znear`: `number` - The near clip plane in eye coordinates.
- `zfar`: `number` - The far clip plane in eye coordinates.
- `fovIsHorizontal` (선택사항): `boolean` - Set to true to treat the fov as horizontal (x-axis) and

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 perspective projection matrix
const persp = pc.Mat4().setPerspective(45, 16 / 9, 1, 1000);
```

### setOrtho()

Sets the specified matrix to an orthographic projection matrix. The function's parameters define the shape of a cuboid-shaped frustum.

#### 매개변수

- `left`: `number` - The x-coordinate for the left edge of the camera's projection plane
- `right`: `number` - The x-coordinate for the right edge of the camera's projection plane
- `bottom`: `number` - The y-coordinate for the bottom edge of the camera's projection
- `top`: `number` - The y-coordinate for the top edge of the camera's projection plane in
- `near`: `number` - The near clip plane in eye coordinates.
- `far`: `number` - The far clip plane in eye coordinates.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 orthographic projection matrix
const ortho = pc.Mat4().ortho(-2, 2, -2, 2, 1, 1000);
```

### setFromAxisAngle()

Sets the specified matrix to a rotation matrix equivalent to a rotation around an axis. The axis must be normalized (unit length) and the angle must be specified in degrees.

#### 매개변수

- `axis`: `Vec3` - The normalized axis vector around which to rotate.
- `angle`: `number` - The angle of rotation in degrees.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 rotation matrix
const rm = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 90);
```

### setTranslate()

Sets the specified matrix to a translation matrix.

#### 매개변수

- `x`: `number` - The x-component of the translation.
- `y`: `number` - The y-component of the translation.
- `z`: `number` - The z-component of the translation.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 translation matrix
const tm = new pc.Mat4().setTranslate(10, 10, 10);
```

### setScale()

Sets the specified matrix to a scale matrix.

#### 매개변수

- `x`: `number` - The x-component of the scale.
- `y`: `number` - The y-component of the scale.
- `z`: `number` - The z-component of the scale.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 scale matrix
const sm = new pc.Mat4().setScale(10, 10, 10);
```

### setViewport()

Sets the specified matrix to a matrix transforming a normalized view volume (in range of -1 .. 1) to their position inside a viewport (in range of 0 .. 1). This encapsulates a scaling to the size of the viewport and a translation to the position of the viewport.

#### 매개변수

- `x`: `number` - The x-component of the position of the viewport (in 0..1 range).
- `y`: `number` - The y-component of the position of the viewport (in 0..1 range).
- `width`: `number` - The width of the viewport (in 0..1 range).
- `height`: `number` - The height of the viewport (in 0..1 range).

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 viewport matrix which scales normalized view volume to full texture viewport
const vm = new pc.Mat4().setViewport(0, 0, 1, 1);
```

### setReflection()

Sets the matrix to a reflection matrix, which can be used as a mirror transformation by the plane.

#### 매개변수

- `normal`: `Vec3` - The normal of the plane to reflect by.
- `distance`: `number` - The distance of plane to reflect by.

#### 반환

`Mat4`: Self for chaining.

### invert()

Sets the matrix to the inverse of a source matrix.

#### 매개변수

- `src` (선택사항): `Mat4` - The matrix to invert. If not set, the matrix is inverted in-place.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 rotation matrix of 180 degrees around the y-axis
const rot = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);

// Invert in place
rot.invert();
```

### set()

Sets matrix data from an array.

#### 매개변수

- `src`: `number[]` - Source array. Must have 16 values.

#### 반환

`Mat4`: Self for chaining.

### setIdentity()

Sets the specified matrix to the identity matrix.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
m.setIdentity();
console.log("The matrix is " + (m.isIdentity() ? "identity" : "not identity"));
```

### setTRS()

Sets the specified matrix to the concatenation of a translation, a quaternion rotation and a scale.

#### 매개변수

- `t`: `Vec3` - A 3-d vector translation.
- `r`: `Quat` - A quaternion rotation.
- `s`: `Vec3` - A 3-d vector scale.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const t = new pc.Vec3(10, 20, 30);
const r = new pc.Quat();
const s = new pc.Vec3(2, 2, 2);

const m = new pc.Mat4();
m.setTRS(t, r, s);
```

### transpose()

Sets the matrix to the transpose of a source matrix.

#### 매개변수

- `src` (선택사항): `Mat4` - The matrix to transpose. If not set, the matrix is transposed in-place.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const m = new pc.Mat4();

// Transpose in place
m.transpose();
```

### getTranslation()

Extracts the translational component from the specified 4x4 matrix.

#### 매개변수

- `t` (선택사항): `Vec3` - The vector to receive the translation of the matrix.

#### 반환

`Vec3`: The translation of the specified 4x4 matrix.

#### 예제

```javascript
// Create a 4x4 matrix
const m = new pc.Mat4();

// Query the translation component
const t = new pc.Vec3();
m.getTranslation(t);
```

### getX()

Extracts the x-axis from the specified 4x4 matrix.

#### 매개변수

- `x` (선택사항): `Vec3` - The vector to receive the x axis of the matrix.

#### 반환

`Vec3`: The x-axis of the specified 4x4 matrix.

#### 예제

```javascript
// Create a 4x4 matrix
const m = new pc.Mat4();

// Query the x-axis component
const x = new pc.Vec3();
m.getX(x);
```

### getY()

Extracts the y-axis from the specified 4x4 matrix.

#### 매개변수

- `y` (선택사항): `Vec3` - The vector to receive the y axis of the matrix.

#### 반환

`Vec3`: The y-axis of the specified 4x4 matrix.

#### 예제

```javascript
// Create a 4x4 matrix
const m = new pc.Mat4();

// Query the y-axis component
const y = new pc.Vec3();
m.getY(y);
```

### getZ()

Extracts the z-axis from the specified 4x4 matrix.

#### 매개변수

- `z` (선택사항): `Vec3` - The vector to receive the z axis of the matrix.

#### 반환

`Vec3`: The z-axis of the specified 4x4 matrix.

#### 예제

```javascript
// Create a 4x4 matrix
const m = new pc.Mat4();

// Query the z-axis component
const z = new pc.Vec3();
m.getZ(z);
```

### getScale()

Extracts the scale component from the specified 4x4 matrix.

#### 매개변수

- `scale` (선택사항): `Vec3` - Vector to receive the scale.

#### 반환

`Vec3`: The scale in X, Y and Z of the specified 4x4 matrix.

#### 예제

```javascript
// Query the scale component
const scale = m.getScale();
```

### setFromEulerAngles()

-1 if the the matrix has an odd number of negative scales (mirrored); 1 otherwise.

#### 매개변수

- `ex`: `number` - Angle to rotate around X axis in degrees.
- `ey`: `number` - Angle to rotate around Y axis in degrees.
- `ez`: `number` - Angle to rotate around Z axis in degrees.

#### 반환

`Mat4`: Self for chaining.

#### 예제

```javascript
const m = new pc.Mat4();
m.setFromEulerAngles(45, 90, 180);
```

### getEulerAngles()

Extracts the Euler angles equivalent to the rotational portion of the specified matrix. The returned Euler angles are in XYZ order an in degrees.

#### 매개변수

- `eulers` (선택사항): `Vec3` - A 3-d vector to receive the Euler angles.

#### 반환

`Vec3`: A 3-d vector containing the Euler angles.

#### 예제

```javascript
// Create a 4x4 rotation matrix of 45 degrees around the y-axis
const m = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 45);

const eulers = m.getEulerAngles();
```

### toString()

Converts the specified matrix to string form.

#### 반환

`string`: The matrix in string form.

#### 예제

```javascript
const m = new pc.Mat4();
// Outputs [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
console.log(m.toString());
```

## 정적 속성

### IDENTITY

**타입:** `Float32Array`

**읽기 전용**

### ZERO

**타입:** `Mat4`

**읽기 전용**

A constant matrix with all elements set to 0.

