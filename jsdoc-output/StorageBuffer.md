# StorageBuffer

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this storage buffer.
- `byteSize`: `number` - The size of the storage buffer in bytes.
- `bufferUsage` (선택사항): `number` - The usage type of the storage buffer. Can be a combination

### destroy()

Frees resources associated with this storage buffer.

### read()

Read the contents of a storage buffer.

#### 매개변수

- `offset` (선택사항): `number` - The byte offset of data to read. Defaults to 0.
- `size` (선택사항): `number` - The byte size of data to read. Defaults to the full size of the
- `data` (선택사항): `ArrayBufferView|null` - Typed array to populate with the data read from the
- `immediate` (선택사항): `boolean` - If true, the read operation will be executed as soon as

#### 반환

`Promise<ArrayBufferView>`: A promise that resolves with the data read from the

### write()

Issues a write operation of the provided data into a storage buffer.

#### 매개변수

- `bufferOffset`: `number` - The offset in bytes to start writing to the storage buffer.
- `data`: `ArrayBufferView` - The data to write to the storage buffer.
- `dataOffset`: `number` - Offset in data to begin writing from. Given in elements if data
- `size`: `number` - Size of content to write from data to buffer. Given in elements if

### clear()

Clear the content of a storage buffer to 0.

#### 매개변수

- `offset` (선택사항): `number` - The byte offset of data to clear. Defaults to 0.
- `size` (선택사항): `number` - The byte size of data to clear. Defaults to the full size of the

