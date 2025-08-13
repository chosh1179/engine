# IndexBuffer

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this index buffer.
- `format`: `number` - The type of each index to be stored in the index buffer. Can be:
- `numIndices`: `number` - The number of indices to be stored in the index buffer.
- `usage` (선택사항): `number` - The usage type of the vertex buffer. Can be:
- `initialData` (선택사항): `ArrayBuffer` - Initial data. If left unspecified, the index buffer
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.storage` (선택사항): `boolean` - Defines if the index buffer can be used as a storage

#### 예제

```javascript
// Create an index buffer holding 3 16-bit indices. The buffer is marked as
// static, hinting that the buffer will never be modified.
const indices = new UInt16Array([0, 1, 2]);
const indexBuffer = new pc.IndexBuffer(graphicsDevice,
pc.INDEXFORMAT_UINT16,
3,
pc.BUFFER_STATIC,
indices);
```

### destroy()

Frees resources associated with this index buffer.

### loseContext()

Called when the rendering context was lost. It releases all context related resources.

### getFormat()

Returns the data format of the specified index buffer.

#### 반환

`number`: The data format of the specified index buffer. Can be:

### getNumIndices()

Returns the number of indices stored in the specified index buffer.

#### 반환

`number`: The number of indices stored in the specified index buffer.

### lock()

Gives access to the block of memory that stores the buffer's indices.

#### 반환

`ArrayBuffer`: A contiguous block of memory where index data can be written to.

### unlock()

Signals that the block of memory returned by a call to the lock function is ready to be given to the graphics hardware. Only unlocked index buffers can be set on the currently active device.

### setData()

Set preallocated data on the index buffer.

#### 매개변수

- `data`: `ArrayBuffer` - The index data to set.

#### 반환

`boolean`: True if the data was set successfully, false otherwise.

### _lockTypedArray()

Get the appropriate typed array from an index buffer.

#### 반환

`Uint8Array|Uint16Array|Uint32Array`: The typed array containing the index data.

### writeData()

Copies the specified number of elements from data into index buffer. Optimized for performance from both typed array as well as array.

#### 매개변수

- `data`: `Uint8Array|Uint16Array|Uint32Array|number[]` - The data to write.
- `count`: `number` - The number of indices to write.

### readData()

Copies index data from index buffer into provided data array.

#### 매개변수

- `data`: `Uint8Array|Uint16Array|Uint32Array|number[]` - The data array to write to.

#### 반환

`number`: The number of indices read.

