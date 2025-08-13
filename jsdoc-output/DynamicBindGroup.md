# DynamicBindGroup

## 속성

### uniformBuffers

**타입:** `number`

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this uniform buffer.
- `format`: `BindGroupFormat` - Format of the bind group.
- `defaultUniformBuffer` (선택사항): `UniformBuffer` - The default uniform buffer. Typically a bind

### destroy()

Frees resources associated with this bind group.

### setUniformBuffer()

Assign a uniform buffer to a slot.

#### 매개변수

- `name`: `string` - The name of the uniform buffer slot
- `uniformBuffer`: `UniformBuffer` - The Uniform buffer to assign to the slot.

### setStorageBuffer()

Assign a storage buffer to a slot.

#### 매개변수

- `name`: `string` - The name of the storage buffer slot.
- `storageBuffer`: `StorageBuffer` - The storage buffer to assign to the slot.

### setTexture()

Assign a texture to a named slot.

#### 매개변수

- `name`: `string` - The name of the texture slot.
- `texture`: `Texture` - Texture to assign to the slot.

### setStorageTexture()

Assign a storage texture to a named slot.

#### 매개변수

- `name`: `string` - The name of the texture slot.
- `texture`: `Texture` - Texture to assign to the slot.

### updateUniformBuffers()

Updates the uniform buffers in this bind group.

### update()

Applies any changes made to the bind group's properties. Note that the content of used uniform buffers needs to be updated before calling this method.

