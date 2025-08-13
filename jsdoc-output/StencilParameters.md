# StencilParameters

**카테고리:** Graphics

Holds stencil test settings.

## 속성

### _func

**타입:** `number`

Holds stencil test settings.

### _ref

**타입:** `number`

### _fail

**타입:** `number`

### _zfail

**타입:** `number`

### _zpass

**타입:** `number`

### _readMask

**타입:** `number`

### _writeMask

**타입:** `number`

### _key

**타입:** `boolean`

## 메서드

### 생성자

Holds stencil test settings.

#### 매개변수

- `options` (선택사항): `object` - Options object to configure the stencil parameters.

### copy()

Copies the contents of a source stencil parameters to this stencil parameters.

#### 매개변수

- `rhs`: `StencilParameters` - A stencil parameters to copy from.

#### 반환

`StencilParameters`: Self for chaining.

### clone()

Clone the stencil parameters.

#### 반환

`StencilParameters`: A cloned StencilParameters object.

## 정적 속성

### DEFAULT

**타입:** `number`

**읽기 전용**

Holds stencil test settings.

