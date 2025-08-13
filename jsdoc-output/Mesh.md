# Mesh

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this mesh.
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.storageVertex` (선택사항): `boolean` - Defines if the vertex buffer can be used as
- `options.storageIndex` (선택사항): `boolean` - Defines if the index buffer can be used as

### destroy()

Create a new Mesh instance from {@link Geometry} object.

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this mesh.
- `geometry`: `Geometry` - The geometry object to create the mesh from.
- `options` (선택사항): `object` - An object that specifies optional inputs for the function as follows:
- `options.storageVertex` (선택사항): `boolean` - Defines if the vertex buffer of the mesh can be used as
- `options.storageIndex` (선택사항): `boolean` - Defines if the index buffer of the mesh can be used as

#### 반환

`Mesh`: A new mesh.

### clear()

Clears the mesh of existing vertices and indices and resets the {@link VertexFormat} associated with the mesh. This call is typically followed by calls to methods such as {@link Mesh#setPositions}, {@link Mesh#setVertexStream} or {@link Mesh#setIndices} and finally {@link Mesh#update} to rebuild the mesh, allowing different {@link VertexFormat}.

#### 매개변수

- `verticesDynamic` (선택사항): `boolean` - Indicates the {@link VertexBuffer} should be created
- `indicesDynamic` (선택사항): `boolean` - Indicates the {@link IndexBuffer} should be created with
- `maxVertices` (선택사항): `number` - A {@link VertexBuffer} will be allocated with at least
- `maxIndices` (선택사항): `number` - An {@link IndexBuffer} will be allocated with at least

### setVertexStream()

Sets the vertex data for any supported semantic.

#### 매개변수

- `semantic`: `string` - The meaning of the vertex element. For supported semantics, see
- `data`: `number[]|ArrayBufferView` - Vertex data for the specified semantic.
- `componentCount`: `number` - The number of values that form a single Vertex element. For
- `numVertices` (선택사항): `number` - The number of vertices to be used from data array. If not
- `dataType` (선택사항): `number` - The format of data when stored in the {@link VertexBuffer}, see
- `dataTypeNormalize` (선택사항): `boolean` - If true, vertex attribute data will be mapped from a
- `asInt` (선택사항): `boolean` - If true, vertex attribute data will be accessible as integer

### getVertexStream()

Gets the vertex data corresponding to a semantic.

#### 매개변수

- `semantic`: `string` - The semantic of the vertex element to get. For supported
- `data`: `number[]|ArrayBufferView` - An array to populate with the vertex data. When

#### 반환

`number`: Returns the number of vertices populated.

### setPositions()

Sets the vertex positions array. Vertices are stored using {@link TYPE_FLOAT32} format.

#### 매개변수

- `positions`: `number[]|ArrayBufferView` - Vertex data containing positions.
- `componentCount` (선택사항): `number` - The number of values that form a single position element.
- `numVertices` (선택사항): `number` - The number of vertices to be used from data array. If not

### setNormals()

Sets the vertex normals array. Normals are stored using {@link TYPE_FLOAT32} format.

#### 매개변수

- `normals`: `number[]|ArrayBufferView` - Vertex data containing normals.
- `componentCount` (선택사항): `number` - The number of values that form a single normal element.
- `numVertices` (선택사항): `number` - The number of vertices to be used from data array. If not

### setUvs()

Sets the vertex uv array. Uvs are stored using {@link TYPE_FLOAT32} format.

#### 매개변수

- `channel`: `number` - The uv channel in [0..7] range.
- `uvs`: `number[]|ArrayBufferView` - Vertex data containing uv-coordinates.
- `componentCount` (선택사항): `number` - The number of values that form a single uv element.
- `numVertices` (선택사항): `number` - The number of vertices to be used from data array. If not

### setColors()

Sets the vertex color array. Colors are stored using {@link TYPE_FLOAT32} format, which is useful for HDR colors.

#### 매개변수

- `colors`: `number[]|ArrayBufferView` - Vertex data containing colors.
- `componentCount` (선택사항): `number` - The number of values that form a single color element.
- `numVertices` (선택사항): `number` - The number of vertices to be used from data array. If not

### setColors32()

Sets the vertex color array. Colors are stored using {@link TYPE_UINT8} format, which is useful for LDR colors. Values in the array are expected in [0..255] range, and are mapped to [0..1] range in the shader.

#### 매개변수

- `colors`: `number[]|ArrayBufferView` - Vertex data containing colors. The array is
- `numVertices` (선택사항): `number` - The number of vertices to be used from data array. If not

### setIndices()

Sets the index array. Indices are stored using 16-bit format by default, unless more than 65535 vertices are specified, in which case 32-bit format is used.

#### 매개변수

- `indices`: `number[]|Uint8Array|Uint16Array|Uint32Array` - The array of indices that
- `numIndices` (선택사항): `number` - The number of indices to be used from data array. If not

### getPositions()

Gets the vertex positions data.

#### 매개변수

- `positions`: `number[]|ArrayBufferView` - An array to populate with the vertex data.

#### 반환

`number`: Returns the number of vertices populated.

### getNormals()

Gets the vertex normals data.

#### 매개변수

- `normals`: `number[]|ArrayBufferView` - An array to populate with the vertex data. When

#### 반환

`number`: Returns the number of vertices populated.

### getUvs()

Gets the vertex uv data.

#### 매개변수

- `channel`: `number` - The uv channel in [0..7] range.
- `uvs`: `number[]|ArrayBufferView` - An array to populate with the vertex data. When

#### 반환

`number`: Returns the number of vertices populated.

### getColors()

Gets the vertex color data.

#### 매개변수

- `colors`: `number[]|ArrayBufferView` - An array to populate with the vertex data. When

#### 반환

`number`: Returns the number of vertices populated.

### getIndices()

Gets the index data.

#### 매개변수

- `indices`: `number[]|Uint8Array|Uint16Array|Uint32Array` - An array to populate with the

#### 반환

`number`: Returns the number of indices populated.

### update()

Applies any changes to vertex stream and indices to mesh. This allocates or reallocates {@link vertexBuffer} or {@link indexBuffer} to fit all provided vertices and indices, and fills them with data.

#### 매개변수

- `primitiveType` (선택사항): `number` - The type of primitive to render.  Can be:
- `updateBoundingBox` (선택사항): `boolean` - True to update bounding box. Bounding box is updated

