# Morph

**카테고리:** Graphics

## 속성

### _aabb

**타입:** `BoundingBox`

## 메서드

### 생성자

#### 매개변수

- `targets`: `MorphTarget[]` - A list of morph targets.
- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this morph target.
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.preferHighPrecision` (선택사항): `boolean` - True if high precision storage should be

### destroy()

Frees video memory allocated by this object.

### _createTexture()

Gets the array of morph targets.

#### 매개변수

- `name`: `string` - The name of the texture.
- `format`: `number` - The format of the texture.
- `levels` (선택사항): `Array` - The levels of the texture.
- `arrayLength` (선택사항): `number` - The length of the texture array.

#### 반환

`Texture`: The created texture.

