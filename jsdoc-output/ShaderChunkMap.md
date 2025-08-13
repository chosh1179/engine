# ShaderChunkMap

**카테고리:** Graphics

A collection of shader chunks, used by {@link ShaderChunks}. This is a map of shader chunk names to their code.  As this class extends `Map`, it can be used as a `Map` as well in addition to custom functionality it provides.

## 메서드

### set()

A collection of shader chunks, used by {@link ShaderChunks}. This is a map of shader chunk names to their code.  As this class extends `Map`, it can be used as a `Map` as well in addition to custom functionality it provides.

#### 매개변수

- `name`: `string` - The name of the shader chunk.
- `code`: `string` - The shader source code.

#### 반환

`this`: The ShaderChunkMap instance.

### add()

Adds multiple shader chunks to the Map. This method accepts an object where the keys are the names of the shader chunks and the values are the shader source code. If an element with the same name already exists, the element will be updated.

#### 매개변수

- `object`: `Object` - Object containing shader chunks.

#### 반환

`this`: The ShaderChunkMap instance.

### delete()

Removes a shader chunk by name from the Map. If the element does not exist, no action is taken.

#### 매개변수

- `name`: `string` - The name of the shader chunk to remove.

#### 반환

`boolean`: True if an element in the Map existed and has been removed, or false if the

### clear()

Removes all shader chunks from the Map.

### copy()

Copy the shader chunk map.

#### 매개변수

- `source`: `ShaderChunkMap` - The instance to copy.

#### 반환

`this`: The destination instance.

