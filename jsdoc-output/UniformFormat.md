# UniformFormat

**카테고리:** Graphics

## 속성

### name

**타입:** `string`

### type

**타입:** `number`

### byteSize

**타입:** `number`

### offset

**타입:** `number`

Index of the uniform in an array of 32bit values (Float32Array and similar)

### scopeId

**타입:** `ScopeId`

### count

**타입:** `number`

Count of elements for arrays, otherwise 0.

### numComponents

**타입:** `number`

Number of components in each element (e.g. vec2 has 2 components, mat4 has 16 components)

## 메서드

### 생성자

#### 매개변수

- `name`: `string` - The name of the uniform.
- `type`: `number` - The type of the uniform. One of the UNIFORMTYPE_*** constants.
- `count`: `number` - The number of elements in the array. Defaults to 0, which represents

### 생성자

A descriptor that defines the layout of of data inside the uniform buffer.

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device.
- `uniforms`: `UniformFormat[]` - An array of uniforms to be stored in the buffer

### get()

Returns format of a uniform with specified name. Returns undefined if the uniform is not found.

#### 매개변수

- `name`: `string` - The name of the uniform.

#### 반환

`UniformFormat|undefined`: - The format of the uniform.

