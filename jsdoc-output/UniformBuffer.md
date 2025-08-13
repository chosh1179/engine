# UniformBuffer

## 속성

### persistent

**타입:** `boolean`

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this uniform
- `format`: `UniformBufferFormat` - Format of the uniform buffer.
- `persistent` (선택사항): `boolean` - Whether the buffer is persistent. Defaults to true.

### destroy()

Frees resources associated with this uniform buffer.

### assignStorage()

Assign a storage to this uniform buffer.

#### 매개변수

- `storage`: `Int32Array` - The storage to assign to this uniform buffer.

### loseContext()

Called when the rendering context was lost. It releases all context related resources.

### setUniform()

Assign a value to the uniform specified by its format. This is the fast version of assigning a value to a uniform, avoiding any lookups.

#### 매개변수

- `uniformFormat`: `UniformFormat` - The format of the uniform.
- `value`: `any` - The value to assign to the uniform.

### set()

Assign a value to the uniform specified by name.

#### 매개변수

- `name`: `string` - The name of the uniform.
- `value`: `any` - The value to assign to the uniform.

### update()

#### 매개변수

- `dynamicBindGroup` (선택사항): `DynamicBindGroup` - The function fills in the info about the

