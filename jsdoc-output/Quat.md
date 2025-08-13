# Quat

**카테고리:** Math

## 속성

### x

**타입:** `number`

### y

**타입:** `number`

The y component of the quaternion.

### z

**타입:** `number`

The z component of the quaternion.

### w

**타입:** `number`

The w component of the quaternion.

## 메서드

### 생성자

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x` (선택사항): `number` - The x value. Defaults to 0.
- `y` (선택사항): `number` - The y value. Defaults to 0.
- `z` (선택사항): `number` - The z value. Defaults to 0.
- `w` (선택사항): `number` - The w value. Defaults to 1.
- `arr`: `number[]` - The array to set the vector values from.
- `x` (선택사항): `number|number[]` - The x value. Defaults to 0. If x is an array of length 4, the
- `y` (선택사항): `number` - The y value. Defaults to 0.
- `z` (선택사항): `number` - The z value. Defaults to 0.
- `w` (선택사항): `number` - The w value. Defaults to 1.

#### 예제

```javascript
const q1 = new pc.Quat(); // defaults to 0, 0, 0, 1
const q2 = new pc.Quat(1, 2, 3, 4);
```

```javascript
const q = new pc.Quat([1, 2, 3, 4]);
```

### clone()

Returns an identical copy of the specified quaternion.

#### 반환

`this`: A new quaternion identical to this one.

#### 예제

```javascript
const q = new pc.Quat(-0.11, -0.15, -0.46, 0.87);
const qclone = q.clone();

console.log("The result of the cloning is: " + qclone.toString());
```

### conjugate()

Conjugates a quaternion.

#### 매개변수

- `src` (선택사항): `Quat` - The quaternion to conjugate. If not set, the operation is done in place.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q = new pc.Quat(1, 2, 3, 4);
q.conjugate();
// q is now [-1, -2, -3, 4]
```

### copy()

Copies the contents of a source quaternion to a destination quaternion.

#### 매개변수

- `rhs`: `Quat` - The quaternion to be copied.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const src = new pc.Quat();
const dst = new pc.Quat();
dst.copy(src);
console.log("The two quaternions are " + (src.equals(dst) ? "equal" : "different"));
```

### dot()

Calculates the dot product of two quaternions.

#### 매개변수

- `other`: `Quat` - The quaternion to calculate the dot product with.

#### 반환

`number`: The dot product of the two quaternions.

#### 예제

```javascript
const a = new pc.Quat(1, 0, 0, 0);
const b = new pc.Quat(0, 1, 0, 0);
console.log("Dot product: " + a.dot(b)); // Outputs 0
```

### equals()

Reports whether two quaternions are equal.

#### 매개변수

- `rhs`: `Quat` - The quaternion to be compared against.

#### 반환

`boolean`: True if the quaternions are equal and false otherwise.

#### 예제

```javascript
const a = new pc.Quat();
const b = new pc.Quat();
console.log("The two quaternions are " + (a.equals(b) ? "equal" : "different"));
```

### equalsApprox()

Reports whether two quaternions are equal using an absolute error tolerance.

#### 매개변수

- `rhs`: `Quat` - The quaternion to be compared against.
- `epsilon` (선택사항): `number` - The maximum difference between each component of the two

#### 반환

`boolean`: True if the quaternions are equal and false otherwise.

#### 예제

```javascript
const a = new pc.Quat();
const b = new pc.Quat();
console.log("The two quaternions are approximately " + (a.equalsApprox(b, 1e-9) ? "equal" : "different"));
```

### getAxisAngle()

Gets the rotation axis and angle for a given quaternion. If a quaternion is created with `setFromAxisAngle`, this method will return the same values as provided in the original parameter list OR functionally equivalent values.

#### 매개변수

- `axis`: `Vec3` - The 3-dimensional vector to receive the axis of rotation.

#### 반환

`number`: Angle, in degrees, of the rotation.

#### 예제

```javascript
const q = new pc.Quat();
q.setFromAxisAngle(new pc.Vec3(0, 1, 0), 90);
const v = new pc.Vec3();
const angle = q.getAxisAngle(v);
// Outputs 90
console.log(angle);
// Outputs [0, 1, 0]
console.log(v.toString());
```

### getEulerAngles()

Converts this quaternion to Euler angles, specified in degrees. The decomposition uses an **intrinsic XYZ** order, representing the angles required to achieve the quaternion's orientation by rotating sequentially: first around the X-axis, then around the newly transformed Y-axis, and finally around the resulting Z-axis.

#### 매개변수

- `eulers` (선택사항): `Vec3` - An optional 3-dimensional vector to receive the calculated

#### 반환

`Vec3`: The 3-dimensional vector holding the Euler angles in degrees. This will be

#### 예제

```javascript
const q = new pc.Quat();
q.setFromAxisAngle(pc.Vec3.UP, 90);
const e = new pc.Vec3();
q.getEulerAngles(e);
// Outputs [0, 90, 0]
console.log(e.toString());
```

### invert()

Generates the inverse of the specified quaternion.

#### 매개변수

- `src` (선택사항): `Quat` - The quaternion to invert. If not set, the operation is done in place.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
// Create a quaternion rotated 180 degrees around the y-axis
const rot = new pc.Quat().setFromEulerAngles(0, 180, 0);

// Invert in place
rot.invert();
```

### length()

Returns the magnitude of the specified quaternion.

#### 반환

`number`: The magnitude of the specified quaternion.

#### 예제

```javascript
const q = new pc.Quat(0, 0, 0, 5);
const len = q.length();
// Outputs 5
console.log("The length of the quaternion is: " + len);
```

### lengthSq()

Returns the magnitude squared of the specified quaternion.

#### 반환

`number`: The magnitude squared of the quaternion.

#### 예제

```javascript
const q = new pc.Quat(3, 4, 0, 0);
const lenSq = q.lengthSq();
// Outputs 25
console.log("The length squared of the quaternion is: " + lenSq);
```

### lerp()

Performs a linear interpolation between two quaternions. The result of the interpolation is written to the quaternion calling the function.

#### 매개변수

- `lhs`: `Quat` - The quaternion to interpolate from.
- `rhs`: `Quat` - The quaternion to interpolate to.
- `alpha`: `number` - The value controlling the interpolation in relation to the two input

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q1 = new pc.Quat(-0.11, -0.15, -0.46, 0.87);
const q2 = new pc.Quat(-0.21, -0.21, -0.67, 0.68);

const result = new pc.Quat();
result.lerp(q1, q2, 0);   // Return q1
result.lerp(q1, q2, 0.5); // Return the midpoint interpolant
result.lerp(q1, q2, 1);   // Return q2
```

### mul()

Returns the result of multiplying the specified quaternions together.

#### 매개변수

- `rhs`: `Quat` - The quaternion used as the second multiplicand of the operation.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const a = new pc.Quat().setFromEulerAngles(0, 30, 0);
const b = new pc.Quat().setFromEulerAngles(0, 60, 0);

// a becomes a 90 degree rotation around the Y axis
// In other words, a = a * b
a.mul(b);

console.log("The result of the multiplication is: " + a.toString());
```

### mulScalar()

Multiplies each element of a quaternion by a number.

#### 매개변수

- `scalar`: `number` - The number to multiply by.
- `src` (선택사항): `Quat` - The quaternion to scale. If not set, the operation is done in place.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q = new pc.Quat(1, 2, 3, 4);
q.mulScalar(2);
// q is now [2, 4, 6, 8]
```

### mul2()

Returns the result of multiplying the specified quaternions together.

#### 매개변수

- `lhs`: `Quat` - The quaternion used as the first multiplicand of the operation.
- `rhs`: `Quat` - The quaternion used as the second multiplicand of the operation.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const a = new pc.Quat().setFromEulerAngles(0, 30, 0);
const b = new pc.Quat().setFromEulerAngles(0, 60, 0);
const r = new pc.Quat();

// r is set to a 90 degree rotation around the Y axis
// In other words, r = a * b
r.mul2(a, b);
```

### normalize()

Normalizes the specified quaternion.

#### 매개변수

- `src` (선택사항): `Quat` - The quaternion to normalize. If not set, the operation is done in place.

#### 반환

`Quat`: The result of the normalization.

#### 예제

```javascript
const v = new pc.Quat(0, 0, 0, 5);
v.normalize();
// Outputs [0, 0, 0, 1]
console.log(v.toString());
```

### set()

Sets the specified quaternion to the supplied numerical values.

#### 매개변수

- `x`: `number` - The x component of the quaternion.
- `y`: `number` - The y component of the quaternion.
- `z`: `number` - The z component of the quaternion.
- `w`: `number` - The w component of the quaternion.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q = new pc.Quat();
q.set(1, 0, 0, 0);

// Outputs 1, 0, 0, 0
console.log("The result of the vector set is: " + q.toString());
```

### setFromAxisAngle()

Sets a quaternion from an angular rotation around an axis.

#### 매개변수

- `axis`: `Vec3` - World space axis around which to rotate. Should be normalized.
- `angle`: `number` - Angle to rotate around the given axis in degrees.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q = new pc.Quat();
q.setFromAxisAngle(pc.Vec3.UP, 90);
```

### setFromEulerAngles()

Sets this quaternion to represent a rotation specified by Euler angles in degrees. The rotation is applied using an **intrinsic XYZ** order: first around the X-axis, then around the newly transformed Y-axis, and finally around the resulting Z-axis.

#### 매개변수

- `ex`: `number|Vec3` - The angle to rotate around the X-axis in degrees, or a Vec3
- `ey` (선택사항): `number` - The angle to rotate around the Y-axis in degrees. This parameter is
- `ez` (선택사항): `number` - The angle to rotate around the Z-axis in degrees. This parameter is

#### 반환

`Quat`: The quaternion itself (this), now representing the orientation from the

#### 예제

```javascript
// Create a quaternion from 3 individual Euler angles (interpreted as X, Y, Z order)
const q1 = new pc.Quat();
q1.setFromEulerAngles(45, 90, 180); // 45 deg around X, then 90 deg around Y', then 180 deg around Z''
console.log("From numbers:", q1.toString());
```

```javascript
// Create the same quaternion from a Vec3 containing the angles (X, Y, Z)
const anglesVec = new pc.Vec3(45, 90, 180);
const q2 = new pc.Quat();
q2.setFromEulerAngles(anglesVec);
console.log("From Vec3:", q2.toString()); // Should match q1
```

### setFromMat4()

Converts the specified 4x4 matrix to a quaternion. Note that since a quaternion is purely a representation for orientation, only the rotational part of the matrix is used.

#### 매개변수

- `m`: `Mat4` - The 4x4 matrix to convert.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
// Create a 4x4 rotation matrix of 180 degrees around the y-axis
const rot = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);

// Convert to a quaternion
const q = new pc.Quat().setFromMat4(rot);
```

### setFromDirections()

Set the quaternion that represents the shortest rotation from one direction to another.

#### 매개변수

- `from`: `Vec3` - The direction to rotate from. It should be normalized.
- `to`: `Vec3` - The direction to rotate to. It should be normalized.

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q = new pc.Quat();
const from = new pc.Vec3(0, 0, 1);
const to = new pc.Vec3(0, 1, 0);
q.setFromDirections(from, to);
```

### slerp()

Performs a spherical interpolation between two quaternions. The result of the interpolation is written to the quaternion calling the function.

#### 매개변수

- `lhs`: `Quat` - The quaternion to interpolate from.
- `rhs`: `Quat` - The quaternion to interpolate to.
- `alpha`: `number` - The value controlling the interpolation in relation to the two input

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q1 = new pc.Quat(-0.11, -0.15, -0.46, 0.87);
const q2 = new pc.Quat(-0.21, -0.21, -0.67, 0.68);

const result = new pc.Quat();
result.slerp(q1, q2, 0);   // Return q1
result.slerp(q1, q2, 0.5); // Return the midpoint interpolant
result.slerp(q1, q2, 1);   // Return q2
```

### transformVector()

Transforms a 3-dimensional vector by the specified quaternion.

#### 매개변수

- `vec`: `Vec3` - The 3-dimensional vector to be transformed.
- `res` (선택사항): `Vec3` - An optional 3-dimensional vector to receive the result of the transformation.

#### 반환

`Vec3`: The transformed vector (res if specified, otherwise a new Vec3).

#### 예제

```javascript
// Create a 3-dimensional vector
const v = new pc.Vec3(1, 2, 3);

// Create a quaternion rotation
const q = new pc.Quat().setFromEulerAngles(10, 20, 30);

const tv = q.transformVector(v);
```

### fromArray()

Set the values of the quaternion from an array.

#### 매개변수

- `arr`: `number[]|ArrayBufferView` - The array to set the quaternion values from.
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements from the

#### 반환

`Quat`: Self for chaining.

#### 예제

```javascript
const q = new pc.Quat();
q.fromArray([20, 10, 5, 0]);
// q is set to [20, 10, 5, 0]
```

### toString()

Converts the quaternion to string form.

#### 반환

`string`: The quaternion in string form.

#### 예제

```javascript
const q = new pc.Quat(0, 0, 0, 1);
// Outputs [0, 0, 0, 1]
console.log(q.toString());
```

### toArray()

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `arr` (선택사항): `number[]` - The array to populate with the quaternion's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the
- `arr`: `ArrayBufferView` - The array to populate with the quaternion's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the
- `arr` (선택사항): `number[]|ArrayBufferView` - The array to populate with the quaternion's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the

#### 반환

`number[]`: The quaternion as an array.

#### 예제

```javascript
const q = new pc.Quat(20, 10, 5, 1);
// Outputs [20, 10, 5, 1]
console.log(q.toArray());
```

## 정적 속성

### IDENTITY

**타입:** `number`

**읽기 전용**

### ZERO

**타입:** `Quat`

**읽기 전용**

A constant quaternion set to [0, 0, 0, 0].

