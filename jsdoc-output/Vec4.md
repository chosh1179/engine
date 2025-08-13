# Vec4

**카테고리:** Math

A 4-dimensional vector.

## 속성

### x

**타입:** `number`

A 4-dimensional vector.

### y

**타입:** `number`

The second component of the vector.

### z

**타입:** `number`

The third component of the vector.

### w

**타입:** `number`

The fourth component of the vector.

## 메서드

### 생성자

A 4-dimensional vector.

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
- `w` (선택사항): `number` - The w value. Defaults to 0.
- `arr`: `number[]` - The array to set the vector values from.
- `x` (선택사항): `number|number[]` - The x value. Defaults to 0. If x is an array of length 4, the
- `y` (선택사항): `number` - The y value. Defaults to 0.
- `z` (선택사항): `number` - The z value. Defaults to 0.
- `w` (선택사항): `number` - The w value. Defaults to 0.

#### 예제

```javascript
const v1 = new pc.Vec4(); // defaults to 0, 0, 0, 0
const v2 = new pc.Vec4(1, 2, 3, 4);
```

```javascript
const v = new pc.Vec4([1, 2, 3, 4]);
```

### add()

Adds a 4-dimensional vector to another in place.

#### 매개변수

- `rhs`: `Vec4` - The vector to add to the specified vector.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(10, 10, 10, 10);
const b = new pc.Vec4(20, 20, 20, 20);

a.add(b);

// Outputs [30, 30, 30]
console.log("The result of the addition is: " + a.toString());
```

### add2()

Adds two 4-dimensional vectors together and returns the result.

#### 매개변수

- `lhs`: `Vec4` - The first vector operand for the addition.
- `rhs`: `Vec4` - The second vector operand for the addition.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(10, 10, 10, 10);
const b = new pc.Vec4(20, 20, 20, 20);
const r = new pc.Vec4();

r.add2(a, b);
// Outputs [30, 30, 30]

console.log("The result of the addition is: " + r.toString());
```

### addScalar()

Adds a number to each element of a vector.

#### 매개변수

- `scalar`: `number` - The number to add.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const vec = new pc.Vec4(3, 4, 5, 6);

vec.addScalar(2);

// Outputs [5, 6, 7, 8]
console.log("The result of the addition is: " + vec.toString());
```

### addScaled()

Adds a 4-dimensional vector scaled by scalar value. Does not modify the vector being added.

#### 매개변수

- `rhs`: `Vec4` - The vector to add to the specified vector.
- `scalar`: `number` - The number to multiply the added vector with.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const vec = new pc.Vec4(1, 2, 3, 4);

vec.addScaled(pc.Vec4.ONE, 2);

// Outputs [3, 4, 5, 6]
console.log("The result of the addition is: " + vec.toString());
```

### clone()

Returns an identical copy of the specified 4-dimensional vector.

#### 반환

`this`: A 4-dimensional vector containing the result of the cloning.

#### 예제

```javascript
const v = new pc.Vec4(10, 20, 30, 40);
const vclone = v.clone();
console.log("The result of the cloning is: " + vclone.toString());
```

### copy()

Copies the contents of a source 4-dimensional vector to a destination 4-dimensional vector.

#### 매개변수

- `rhs`: `Vec4` - A vector to copy to the specified vector.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const src = new pc.Vec4(10, 20, 30, 40);
const dst = new pc.Vec4();

dst.copy(src);

console.log("The two vectors are " + (dst.equals(src) ? "equal" : "different"));
```

### div()

Divides a 4-dimensional vector by another in place.

#### 매개변수

- `rhs`: `Vec4` - The vector to divide the specified vector by.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(4, 9, 16, 25);
const b = new pc.Vec4(2, 3, 4, 5);

a.div(b);

// Outputs [2, 3, 4, 5]
console.log("The result of the division is: " + a.toString());
```

### div2()

Divides one 4-dimensional vector by another and writes the result to the specified vector.

#### 매개변수

- `lhs`: `Vec4` - The dividend vector (the vector being divided).
- `rhs`: `Vec4` - The divisor vector (the vector dividing the dividend).

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(4, 9, 16, 25);
const b = new pc.Vec4(2, 3, 4, 5);
const r = new pc.Vec4();

r.div2(a, b);

// Outputs [2, 3, 4, 5]
console.log("The result of the division is: " + r.toString());
```

### divScalar()

Divides each element of a vector by a number.

#### 매개변수

- `scalar`: `number` - The number to divide by.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const vec = new pc.Vec4(3, 6, 9, 12);

vec.divScalar(3);

// Outputs [1, 2, 3, 4]
console.log("The result of the division is: " + vec.toString());
```

### dot()

Returns the result of a dot product operation performed on the two specified 4-dimensional vectors.

#### 매개변수

- `rhs`: `Vec4` - The second 4-dimensional vector operand of the dot product.

#### 반환

`number`: The result of the dot product operation.

#### 예제

```javascript
const v1 = new pc.Vec4(5, 10, 20, 40);
const v2 = new pc.Vec4(10, 20, 40, 80);
const v1dotv2 = v1.dot(v2);
console.log("The result of the dot product is: " + v1dotv2);
```

### equals()

Reports whether two vectors are equal.

#### 매개변수

- `rhs`: `Vec4` - The vector to compare to the specified vector.

#### 반환

`boolean`: True if the vectors are equal and false otherwise.

#### 예제

```javascript
const a = new pc.Vec4(1, 2, 3, 4);
const b = new pc.Vec4(5, 6, 7, 8);
console.log("The two vectors are " + (a.equals(b) ? "equal" : "different"));
```

### equalsApprox()

Reports whether two vectors are equal using an absolute error tolerance.

#### 매개변수

- `rhs`: `Vec4` - The vector to be compared against.
- `epsilon` (선택사항): `number` - The maximum difference between each component of the two

#### 반환

`boolean`: True if the vectors are equal and false otherwise.

#### 예제

```javascript
const a = new pc.Vec4();
const b = new pc.Vec4();
console.log("The two vectors are approximately " + (a.equalsApprox(b, 1e-9) ? "equal" : "different"));
```

### length()

Returns the magnitude of the specified 4-dimensional vector.

#### 반환

`number`: The magnitude of the specified 4-dimensional vector.

#### 예제

```javascript
const vec = new pc.Vec4(3, 4, 0, 0);
const len = vec.length();
// Outputs 5
console.log("The length of the vector is: " + len);
```

### lengthSq()

Returns the magnitude squared of the specified 4-dimensional vector.

#### 반환

`number`: The magnitude of the specified 4-dimensional vector.

#### 예제

```javascript
const vec = new pc.Vec4(3, 4, 0);
const len = vec.lengthSq();
// Outputs 25
console.log("The length squared of the vector is: " + len);
```

### lerp()

Returns the result of a linear interpolation between two specified 4-dimensional vectors.

#### 매개변수

- `lhs`: `Vec4` - The 4-dimensional to interpolate from.
- `rhs`: `Vec4` - The 4-dimensional to interpolate to.
- `alpha`: `number` - The value controlling the point of interpolation. Between 0 and 1,

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(0, 0, 0, 0);
const b = new pc.Vec4(10, 10, 10, 10);
const r = new pc.Vec4();

r.lerp(a, b, 0);   // r is equal to a
r.lerp(a, b, 0.5); // r is 5, 5, 5, 5
r.lerp(a, b, 1);   // r is equal to b
```

### mul()

Multiplies a 4-dimensional vector to another in place.

#### 매개변수

- `rhs`: `Vec4` - The 4-dimensional vector used as the second multiplicand of the operation.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(2, 3, 4, 5);
const b = new pc.Vec4(4, 5, 6, 7);

a.mul(b);

// Outputs 8, 15, 24, 35
console.log("The result of the multiplication is: " + a.toString());
```

### mul2()

Returns the result of multiplying the specified 4-dimensional vectors together.

#### 매개변수

- `lhs`: `Vec4` - The 4-dimensional vector used as the first multiplicand of the operation.
- `rhs`: `Vec4` - The 4-dimensional vector used as the second multiplicand of the operation.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(2, 3, 4, 5);
const b = new pc.Vec4(4, 5, 6, 7);
const r = new pc.Vec4();

r.mul2(a, b);

// Outputs 8, 15, 24, 35
console.log("The result of the multiplication is: " + r.toString());
```

### mulScalar()

Multiplies each element of a vector by a number.

#### 매개변수

- `scalar`: `number` - The number to multiply by.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const vec = new pc.Vec4(3, 6, 9, 12);

vec.mulScalar(3);

// Outputs [9, 18, 27, 36]
console.log("The result of the multiplication is: " + vec.toString());
```

### normalize()

Returns this 4-dimensional vector converted to a unit vector in place. If the vector has a length of zero, the vector's elements will be set to zero.

#### 매개변수

- `src` (선택사항): `Vec4` - The vector to normalize. If not set, the operation is done in place.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const v = new pc.Vec4(25, 0, 0, 0);

v.normalize();

// Outputs 1, 0, 0, 0
console.log("The result of the vector normalization is: " + v.toString());
```

### floor()

Each element is set to the largest integer less than or equal to its value.

#### 매개변수

- `src` (선택사항): `Vec4` - The vector to floor. If not set, the operation is done in place.

#### 반환

`Vec4`: Self for chaining.

### ceil()

Each element is rounded up to the next largest integer.

#### 매개변수

- `src` (선택사항): `Vec4` - The vector to ceil. If not set, the operation is done in place.

#### 반환

`Vec4`: Self for chaining.

### round()

Each element is rounded up or down to the nearest integer.

#### 매개변수

- `src` (선택사항): `Vec4` - The vector to round. If not set, the operation is done in place.

#### 반환

`Vec4`: Self for chaining.

### min()

Each element is assigned a value from rhs parameter if it is smaller.

#### 매개변수

- `rhs`: `Vec4` - The 4-dimensional vector used as the source of elements to compare to.

#### 반환

`Vec4`: Self for chaining.

### max()

Each element is assigned a value from rhs parameter if it is larger.

#### 매개변수

- `rhs`: `Vec4` - The 4-dimensional vector used as the source of elements to compare to.

#### 반환

`Vec4`: Self for chaining.

### set()

Sets the specified 4-dimensional vector to the supplied numerical values.

#### 매개변수

- `x`: `number` - The value to set on the first component of the vector.
- `y`: `number` - The value to set on the second component of the vector.
- `z`: `number` - The value to set on the third component of the vector.
- `w`: `number` - The value to set on the fourth component of the vector.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const v = new pc.Vec4();
v.set(5, 10, 20, 40);

// Outputs 5, 10, 20, 40
console.log("The result of the vector set is: " + v.toString());
```

### sub()

Subtracts a 4-dimensional vector from another in place.

#### 매개변수

- `rhs`: `Vec4` - The vector to add to the specified vector.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(10, 10, 10, 10);
const b = new pc.Vec4(20, 20, 20, 20);

a.sub(b);

// Outputs [-10, -10, -10, -10]
console.log("The result of the subtraction is: " + a.toString());
```

### sub2()

Subtracts two 4-dimensional vectors from one another and returns the result.

#### 매개변수

- `lhs`: `Vec4` - The first vector operand for the subtraction.
- `rhs`: `Vec4` - The second vector operand for the subtraction.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const a = new pc.Vec4(10, 10, 10, 10);
const b = new pc.Vec4(20, 20, 20, 20);
const r = new pc.Vec4();

r.sub2(a, b);

// Outputs [-10, -10, -10, -10]
console.log("The result of the subtraction is: " + r.toString());
```

### subScalar()

Subtracts a number from each element of a vector.

#### 매개변수

- `scalar`: `number` - The number to subtract.

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const vec = new pc.Vec4(3, 4, 5, 6);

vec.subScalar(2);

// Outputs [1, 2, 3, 4]
console.log("The result of the subtraction is: " + vec.toString());
```

### fromArray()

Set the values of the vector from an array.

#### 매개변수

- `arr`: `number[]|ArrayBufferView` - The array to set the vector values from.
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements from the

#### 반환

`Vec4`: Self for chaining.

#### 예제

```javascript
const v = new pc.Vec4();
v.fromArray([20, 10, 5, 0]);
// v is set to [20, 10, 5, 0]
```

### toString()

Converts the vector to string form.

#### 반환

`string`: The vector in string form.

#### 예제

```javascript
const v = new pc.Vec4(20, 10, 5, 0);
// Outputs [20, 10, 5, 0]
console.log(v.toString());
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

- `arr` (선택사항): `number[]` - The array to populate with the vector's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the
- `arr`: `ArrayBufferView` - The array to populate with the vector's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the
- `arr` (선택사항): `number[]|ArrayBufferView` - The array to populate with the vector's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the

#### 반환

`number[]`: The vector as an array.

#### 예제

```javascript
const v = new pc.Vec4(20, 10, 5, 1);
// Outputs [20, 10, 5, 1]
console.log(v.toArray());
```

## 정적 속성

### ZERO

**타입:** `number`

**읽기 전용**

A 4-dimensional vector.

### HALF

**타입:** `Vec4`

**읽기 전용**

A constant vector set to [0.5, 0.5, 0.5, 0.5].

### ONE

**타입:** `Vec4`

**읽기 전용**

A constant vector set to [1, 1, 1, 1].

