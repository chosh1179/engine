# VertexBuffer

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this vertex
- `format`: `VertexFormat` - The vertex format of this vertex buffer.
- `numVertices`: `number` - The number of vertices that this vertex buffer will hold.
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.usage` (선택사항): `number` - The usage type of the vertex buffer (see BUFFER_*).
- `options.data` (선택사항): `ArrayBuffer` - Initial data.
- `options.storage` (선택사항): `boolean` - Defines if the vertex buffer can be used as a storage

### destroy()

Frees resources associated with this vertex buffer.

### loseContext()

Called when the rendering context was lost. It releases all context related resources.

### getFormat()

Returns the data format of the specified vertex buffer.

#### 반환

`VertexFormat`: The data format of the specified vertex buffer.

### getUsage()

Returns the usage type of the specified vertex buffer. This indicates whether the buffer can be modified once and used many times {@link BUFFER_STATIC}, modified repeatedly and used many times {@link BUFFER_DYNAMIC} or modified once and used at most a few times {@link BUFFER_STREAM}.

#### 반환

`number`: The usage type of the vertex buffer (see BUFFER_*).

### getNumVertices()

Returns the number of vertices stored in the specified vertex buffer.

#### 반환

`number`: The number of vertices stored in the vertex buffer.

### lock()

Returns a mapped memory block representing the content of the vertex buffer.

#### 반환

`ArrayBuffer`: An array containing the byte data stored in the vertex buffer.

### unlock()

Notifies the graphics engine that the client side copy of the vertex buffer's memory can be returned to the control of the graphics driver.

### setData()

Copies data into vertex buffer's memory.

#### 매개변수

- `data` (선택사항): `ArrayBuffer` - Source data to copy.

#### 반환

`boolean`: True if function finished successfully, false otherwise.

