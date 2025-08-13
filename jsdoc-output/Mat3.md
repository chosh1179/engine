# Mat3

**카테고리:** Math

## 메서드

### 생성자

### clone()

Creates a duplicate of the specified matrix.

#### 반환

`this`: A duplicate matrix.

#### 예제

```javascript
const src = new pc.Mat3().translate(10, 20, 30);
const dst = src.clone();
console.log("The two matrices are " + (src.equals(dst) ? "equal" : "different"));
```

### copy()

Copies the contents of a source 3x3 matrix to a destination 3x3 matrix.

#### 매개변수

- `rhs`: `Mat3` - A 3x3 matrix to be copied.

#### 반환

`Mat3`: Self for chaining.

#### 예제

```javascript
const src = new pc.Mat3().translate(10, 20, 30);
const dst = new pc.Mat3();
dst.copy(src);
console.log("The two matrices are " + (src.equals(dst) ? "equal" : "different"));
```

### set()

Copies the contents of a source array[9] to a destination 3x3 matrix.

#### 매개변수

- `src`: `number[]` - An array[9] to be copied.

#### 반환

`Mat3`: Self for chaining.

#### 예제

```javascript
const dst = new pc.Mat3();
dst.set([0, 1, 2, 3, 4, 5, 6, 7, 8]);
```

### getX()

Extracts the x-axis from the specified matrix.

#### 매개변수

- `x` (선택사항): `Vec3` - The vector to receive the x axis of the matrix.

#### 반환

`Vec3`: The x-axis of the specified matrix.

### getY()

Extracts the y-axis from the specified matrix.

#### 매개변수

- `y` (선택사항): `Vec3` - The vector to receive the y axis of the matrix.

#### 반환

`Vec3`: The y-axis of the specified matrix.

### getZ()

Extracts the z-axis from the specified matrix.

#### 매개변수

- `z` (선택사항): `Vec3` - The vector to receive the z axis of the matrix.

#### 반환

`Vec3`: The z-axis of the specified matrix.

### equals()

Reports whether two matrices are equal.

#### 매개변수

- `rhs`: `Mat3` - The other matrix.

#### 반환

`boolean`: True if the matrices are equal and false otherwise.

#### 예제

```javascript
const a = new pc.Mat3().translate(10, 20, 30);
const b = new pc.Mat3();
console.log("The two matrices are " + (a.equals(b) ? "equal" : "different"));
```

### isIdentity()

Reports whether the specified matrix is the identity matrix.

#### 반환

`boolean`: True if the matrix is identity and false otherwise.

#### 예제

```javascript
const m = new pc.Mat3();
console.log("The matrix is " + (m.isIdentity() ? "identity" : "not identity"));
```

### setIdentity()

Sets the matrix to the identity matrix.

#### 반환

`Mat3`: Self for chaining.

#### 예제

```javascript
m.setIdentity();
console.log("The matrix is " + (m.isIdentity() ? "identity" : "not identity"));
```

### toString()

Converts the matrix to string form.

#### 반환

`string`: The matrix in string form.

#### 예제

```javascript
const m = new pc.Mat3();
// Outputs [1, 0, 0, 0, 1, 0, 0, 0, 1]
console.log(m.toString());
```

### transpose()

Generates the transpose of the specified 3x3 matrix.

#### 매개변수

- `src` (선택사항): `Mat3` - The matrix to transpose. If not set, the matrix is transposed in-place.

#### 반환

`Mat3`: Self for chaining.

#### 예제

```javascript
const m = new pc.Mat3();

// Transpose in place
m.transpose();
```

### setFromMat4()

Converts the specified 4x4 matrix to a Mat3.

#### 매개변수

- `m`: `Mat4` - The 4x4 matrix to convert.

#### 반환

`Mat3`: Self for chaining.

### setFromQuat()

Sets this matrix to the given quaternion rotation.

#### 매개변수

- `r`: `Quat` - A quaternion rotation.

#### 반환

`Mat3`: Self for chaining.

#### 예제

```javascript
const r = new pc.Quat(1, 2, 3, 4).normalize();

const m = new pc.Mat4();
m.setFromQuat(r);
```

### invertMat4()

Set the matrix to the inverse of the specified 4x4 matrix.

#### 매개변수

- `src`: `Mat4` - The 4x4 matrix to invert.

#### 반환

`Mat3`: Self for chaining.

### transformVector()

Transforms a 3-dimensional vector by a 3x3 matrix.

#### 매개변수

- `vec`: `Vec3` - The 3-dimensional vector to be transformed.
- `res` (선택사항): `Vec3` - An optional 3-dimensional vector to receive the result of the

#### 반환

`Vec3`: The input vector v transformed by the current instance.

## 정적 속성

### IDENTITY

**타입:** `Float32Array`

**읽기 전용**

### ZERO

**타입:** `Mat3`

**읽기 전용**

A constant matrix with all elements set to 0.

