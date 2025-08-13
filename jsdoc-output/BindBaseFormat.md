# BindBaseFormat

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `name`: `string` - The name of the resource.
- `visibility`: `number` - A bit-flag that specifies the shader stages in which the resource

### 생성자

A class to describe the format of the uniform buffer for {@link BindGroupFormat}.

#### 매개변수

- `name`: `string` - The name of the storage buffer.
- `visibility`: `number` - A bit-flag that specifies the shader stages in which the storage
- `readOnly` (선택사항): `boolean` - Whether the storage buffer is read-only, or read-write. Defaults

### 생성자

A class to describe the format of the texture for {@link BindGroupFormat}.

#### 매개변수

- `name`: `string` - The name of the storage buffer.
- `visibility`: `number` - A bit-flag that specifies the shader stages in which the storage
- `textureDimension` (선택사항): `string` - The dimension of the texture. Defaults to
- `sampleType` (선택사항): `number` - The type of the texture samples. Defaults to
- `hasSampler` (선택사항): `boolean` - True if the sampler for the texture is needed. Note that if the
- `samplerName` (선택사항): `string|null` - Optional name of the sampler. Defaults to null.

### 생성자

A class to describe the format of the storage texture for {@link BindGroupFormat}. Storage texture is a texture created with the storage flag set to true, which allows it to be used as an output of a compute shader. Note: At the current time, storage textures are only supported in compute shaders in a write-only mode.

#### 매개변수

- `name`: `string` - The name of the storage buffer.
- `format` (선택사항): `number` - The pixel format of the texture. Note that not all formats can be
- `textureDimension` (선택사항): `string` - The dimension of the texture. Defaults to
- `write` (선택사항): `boolean` - Whether the storage texture is writeable. Defaults to true.
- `read` (선택사항): `boolean` - Whether the storage texture is readable. Defaults to false. Note

### 생성자

BindGroupFormat is a data structure that defines the layout of resources (buffers, textures, samplers) used by rendering or compute shaders. It describes the binding points for each resource type, and the visibility of these resources in the shader stages. Currently this class is only used on WebGPU platform to specify the input and output resources for vertex, fragment and compute shaders written in {@link SHADERLANGUAGE_WGSL} language.

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this vertex format.
- `formats`: `(BindTextureFormat|BindStorageTextureFormat|BindUniformBufferFormat|BindStorageBufferFormat)[]` - * An array of bind formats. Note that each entry in the array uses up one slot. The exception

### destroy()

Frees resources associated with this bind group.

### getTexture()

Returns format of texture with specified name.

#### 매개변수

- `name`: `string` - The name of the texture slot.

#### 반환

`BindTextureFormat|null`: - The format.

### getStorageTexture()

Returns format of storage texture with specified name.

#### 매개변수

- `name`: `string` - The name of the texture slot.

#### 반환

`BindStorageTextureFormat|null`: - The format.

