# Color

**카테고리:** Math

An RGBA color. Each color component is a floating point value in the range 0 to 1. The {@link r} (red), {@link g} (green) and {@link b} (blue) components define a color in RGB color space. The {@link a} (alpha) component defines transparency. An alpha of 1 is fully opaque. An alpha of 0 is fully transparent.

## 속성

### r

**타입:** `number`

An RGBA color. Each color component is a floating point value in the range 0 to 1. The {@link r} (red), {@link g} (green) and {@link b} (blue) components define a color in RGB color space. The {@link a} (alpha) component defines transparency. An alpha of 1 is fully opaque. An alpha of 0 is fully transparent.

### g

**타입:** `number`

The green component of the color.

### b

**타입:** `number`

The blue component of the color.

### a

**타입:** `number`

The alpha component of the color.

## 메서드

### 생성자

An RGBA color. Each color component is a floating point value in the range 0 to 1. The {@link r} (red), {@link g} (green) and {@link b} (blue) components define a color in RGB color space. The {@link a} (alpha) component defines transparency. An alpha of 1 is fully opaque. An alpha of 0 is fully transparent.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `r` (선택사항): `number` - The r value. Defaults to 0.
- `g` (선택사항): `number` - The g value. Defaults to 0.
- `b` (선택사항): `number` - The b value. Defaults to 0.
- `a` (선택사항): `number` - The a value. Defaults to 1.
- `arr`: `number[]` - The array to set the color values from.
- `r` (선택사항): `number|number[]` - The r value. Defaults to 0. If r is an array of length 3 or
- `g` (선택사항): `number` - The g value. Defaults to 0.
- `b` (선택사항): `number` - The b value. Defaults to 0.
- `a` (선택사항): `number` - The a value. Defaults to 1.

#### 예제

```javascript
const c1 = new pc.Color(); // defaults to 0, 0, 0, 1
const c2 = new pc.Color(0.1, 0.2, 0.3, 0.4);
```

```javascript
const c = new pc.Color([0.1, 0.2, 0.3, 0.4]);
```

### clone()

Returns a clone of the specified color.

#### 반환

`this`: A duplicate color object.

### copy()

Copies the contents of a source color to a destination color.

#### 매개변수

- `rhs`: `Color` - A color to copy to the specified color.

#### 반환

`Color`: Self for chaining.

#### 예제

```javascript
const src = new pc.Color(1, 0, 0, 1);
const dst = new pc.Color();

dst.copy(src);

console.log("The two colors are " + (dst.equals(src) ? "equal" : "different"));
```

### equals()

Reports whether two colors are equal.

#### 매개변수

- `rhs`: `Color` - The color to compare to the specified color.

#### 반환

`boolean`: True if the colors are equal and false otherwise.

#### 예제

```javascript
const a = new pc.Color(1, 0, 0, 1);
const b = new pc.Color(1, 1, 0, 1);
console.log("The two colors are " + (a.equals(b) ? "equal" : "different"));
```

### set()

Assign values to the color components, including alpha.

#### 매개변수

- `r`: `number` - The value for red (0-1).
- `g`: `number` - The value for blue (0-1).
- `b`: `number` - The value for green (0-1).
- `a` (선택사항): `number` - The value for the alpha (0-1), defaults to 1.

#### 반환

`Color`: Self for chaining.

### lerp()

Returns the result of a linear interpolation between two specified colors.

#### 매개변수

- `lhs`: `Color` - The color to interpolate from.
- `rhs`: `Color` - The color to interpolate to.
- `alpha`: `number` - The value controlling the point of interpolation. Between 0 and 1,

#### 반환

`Color`: Self for chaining.

#### 예제

```javascript
const a = new pc.Color(0, 0, 0);
const b = new pc.Color(1, 1, 0.5);
const r = new pc.Color();

r.lerp(a, b, 0);   // r is equal to a
r.lerp(a, b, 0.5); // r is 0.5, 0.5, 0.25
r.lerp(a, b, 1);   // r is equal to b
```

### linear()

Converts the color from gamma to linear color space.

#### 매개변수

- `src` (선택사항): `Color` - The color to convert to linear color space. If not set, the operation

#### 반환

`Color`: Self for chaining.

### gamma()

Converts the color from linear to gamma color space.

#### 매개변수

- `src` (선택사항): `Color` - The color to convert to gamma color space. If not set, the operation is

#### 반환

`Color`: Self for chaining.

### mulScalar()

Multiplies RGB elements of a Color by a number. Note that the alpha value is left unchanged.

#### 매개변수

- `scalar`: `number` - The number to multiply by.

#### 반환

`Color`: Self for chaining.

### fromString()

Set the values of the color from a string representation '#11223344' or '#112233'.

#### 매개변수

- `hex`: `string` - A string representation in the format '#RRGGBBAA' or '#RRGGBB'. Where

#### 반환

`Color`: Self for chaining.

### fromArray()

Set the values of the vector from an array.

#### 매개변수

- `arr`: `number[]` - The array to set the vector values from.
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements from the

#### 반환

`Color`: Self for chaining.

#### 예제

```javascript
const c = new pc.Color();
c.fromArray([1, 0, 1, 1]);
// c is set to [1, 0, 1, 1]
```

### toString()

Converts the color to string form. The format is '#RRGGBBAA', where RR, GG, BB, AA are the red, green, blue and alpha values. When the alpha value is not included (the default), this is the same format as used in HTML/CSS.

#### 매개변수

- `alpha`: `boolean` - If true, the output string will include the alpha value.
- `asArray` (선택사항): `boolean` - If true, the output will be an array of numbers. Defaults to false.

#### 반환

`string`: The color in string form.

#### 예제

```javascript
const c = new pc.Color(1, 1, 1);
// Outputs #ffffffff
console.log(c.toString());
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

- `arr` (선택사항): `number[]` - The array to populate with the color's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the
- `arr`: `ArrayBufferView` - The array to populate with the color's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the
- `arr` (선택사항): `number[]|ArrayBufferView` - The array to populate with the color's number
- `offset` (선택사항): `number` - The zero-based index at which to start copying elements to the
- `alpha` (선택사항): `boolean` - If true, the output array will include the alpha value.

#### 반환

`number[]`: The color as an array.

#### 예제

```javascript
const c = new pc.Color(1, 1, 1);
// Outputs [1, 1, 1, 1]
console.log(c.toArray());
```

## 정적 속성

### BLACK

**타입:** `number`

**읽기 전용**

An RGBA color. Each color component is a floating point value in the range 0 to 1. The {@link r} (red), {@link g} (green) and {@link b} (blue) components define a color in RGB color space. The {@link a} (alpha) component defines transparency. An alpha of 1 is fully opaque. An alpha of 0 is fully transparent.

### BLUE

**타입:** `Color`

**읽기 전용**

A constant color set to blue [0, 0, 1, 1].

### CYAN

**타입:** `Color`

**읽기 전용**

A constant color set to cyan [0, 1, 1, 1].

### GRAY

**타입:** `Color`

**읽기 전용**

A constant color set to gray [0.5, 0.5, 0.5, 1].

### GREEN

**타입:** `Color`

**읽기 전용**

A constant color set to green [0, 1, 0, 1].

### MAGENTA

**타입:** `Color`

**읽기 전용**

A constant color set to magenta [1, 0, 1, 1].

### RED

**타입:** `Color`

**읽기 전용**

A constant color set to red [1, 0, 0, 1].

### WHITE

**타입:** `Color`

**읽기 전용**

A constant color set to white [1, 1, 1, 1].

### YELLOW

**타입:** `Color`

**읽기 전용**

A constant color set to yellow [1, 1, 0, 1].

