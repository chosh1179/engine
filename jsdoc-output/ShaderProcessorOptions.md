# ShaderProcessorOptions

## 속성

### vertexFormat

**타입:** `UniformBufferFormat[]`

## 메서드

### 생성자

#### 매개변수

- `viewUniformFormat` (선택사항): `UniformBufferFormat` - Format of the uniform buffer.
- `viewBindGroupFormat` (선택사항): `BindGroupFormat` - Format of the bind group.
- `vertexFormat` (선택사항): `VertexFormat` - Format of the vertex buffer.

### hasUniform()

Get the bind group index for the uniform name.

#### 매개변수

- `name`: `string` - The name of the uniform.

#### 반환

`boolean`: - Returns true if the uniform exists, false otherwise.

### hasTexture()

Get the bind group texture slot for the texture uniform name.

#### 매개변수

- `name`: `string` - The name of the texture uniform.

#### 반환

`boolean`: - Returns true if the texture uniform exists, false otherwise.

### generateKey()

Generate unique key representing the processing options.

#### 매개변수

- `device`: `GraphicsDevice` - The device.

#### 반환

`string`: - Returns the key.

