# VertexIteratorAccessor

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `buffer`: `ArrayBuffer` - The vertex buffer containing the attribute to be accessed.
- `vertexElement`: `object` - The vertex attribute to be accessed.
- `vertexElement.name`: `string` - The meaning of the vertex element. This is used to link
- `vertexElement.numComponents`: `number` - The number of components of the vertex
- `vertexElement.dataType`: `number` - The data type of the attribute. Can be:
- `vertexElement.normalize`: `boolean` - If true, vertex attribute data will be mapped
- `vertexElement.offset`: `number` - The number of initial bytes at the start of a vertex
- `vertexElement.stride`: `number` - The number of total bytes that are between the start
- `vertexElement.scopeId`: `ScopeId` - The shader input variable corresponding to the
- `vertexElement.size`: `number` - The size of the attribute in bytes.
- `vertexFormat`: `VertexFormat` - A vertex format that defines the layout of vertex data

### get()

Get a attribute component at the iterator's current index.

#### 매개변수

- `offset`: `number` - The component offset. Should be either 0, 1, 2, or 3.

#### 반환

`number`: The value of a attribute component.

### set()

Set all the attribute components at the iterator's current index.

#### 매개변수

- `a`: `number` - The first component value.
- `b` (선택사항): `number` - The second component value (if applicable).
- `c` (선택사항): `number` - The third component value (if applicable).
- `d` (선택사항): `number` - The fourth component value (if applicable).

### getToArray()

Read attribute components to an output array.

#### 매개변수

- `offset`: `number` - The component offset at which to read data from the buffer. Will be
- `outputArray`: `number[]|ArrayBufferView` - The output array to write data into.
- `outputIndex`: `number` - The output index at which to write into the output array.

### setFromArray()

Write attribute components from an input array.

#### 매개변수

- `index`: `number` - The starting index at which to write data into the buffer. Will be
- `inputArray`: `number[]|ArrayBufferView` - The input array to read data from.
- `inputIndex`: `number` - The input index at which to read from the input array.

### 생성자

A vertex iterator simplifies the process of writing vertex data to a vertex buffer.

#### 매개변수

- `vertexBuffer`: `VertexBuffer` - The vertex buffer to be iterated.

### next()

The vertex buffer elements.

#### 매개변수

- `count` (선택사항): `number` - Number of steps to move on when calling next. Defaults to 1.

#### 예제

```javascript
const iterator = new pc.VertexIterator(vertexBuffer);
iterator.element[pc.SEMANTIC_POSITION].set(-0.9, -0.9, 0.0);
iterator.element[pc.SEMANTIC_COLOR].set(255, 0, 0, 255);
iterator.next();
iterator.element[pc.SEMANTIC_POSITION].set(0.9, -0.9, 0.0);
iterator.element[pc.SEMANTIC_COLOR].set(0, 255, 0, 255);
iterator.next();
iterator.element[pc.SEMANTIC_POSITION].set(0.0, 0.9, 0.0);
iterator.element[pc.SEMANTIC_COLOR].set(0, 0, 255, 255);
iterator.end();
```

### end()

Notifies the vertex buffer being iterated that writes are complete. Internally the vertex buffer is unlocked and vertex data is uploaded to video memory.

#### 예제

```javascript
const iterator = new pc.VertexIterator(vertexBuffer);
iterator.element[pc.SEMANTIC_POSITION].set(-0.9, -0.9, 0.0);
iterator.element[pc.SEMANTIC_COLOR].set(255, 0, 0, 255);
iterator.next();
iterator.element[pc.SEMANTIC_POSITION].set(0.9, -0.9, 0.0);
iterator.element[pc.SEMANTIC_COLOR].set(0, 255, 0, 255);
iterator.next();
iterator.element[pc.SEMANTIC_POSITION].set(0.0, 0.9, 0.0);
iterator.element[pc.SEMANTIC_COLOR].set(0, 0, 255, 255);
iterator.end();
```

### writeData()

Copies data for specified semantic into vertex buffer. Works with both interleaved (slower) and non-interleaved (fast) vertex buffers.

#### 매개변수

- `semantic`: `string` - The semantic of the vertex element to set.
- `data`: `number[]|ArrayBufferView` - The data to set.
- `numVertices`: `number` - The number of vertices to write.

### readData()

Function to extract elements of a specified semantic from vertex buffer into flat array (data). Works with both interleaved (slower) and non-interleaved (fast) vertex buffers. Returns number of vertices. Note: when data is a typed array and is smaller than needed, only part of the data gets copied out (typed arrays ignore read/write out of range).

#### 매개변수

- `semantic`: `string` - The semantic of the vertex element to read.
- `data`: `number[]|ArrayBufferView` - The array to receive the data.

#### 반환

`number`: The number of vertices read.

