# Untar

A utility class for untaring archives from a fetch request. It processes files from a tar file in a streamed manner, so asset parsing can happen in parallel instead of all at once at the end.

## 메서드

### 생성자

A utility class for untaring archives from a fetch request. It processes files from a tar file in a streamed manner, so asset parsing can happen in parallel instead of all at once at the end. /

#### 매개변수

- `fetchPromise`: `Promise` - A Promise object returned from a fetch request.
- `assetsPrefix`: `string` - Assets registry files prefix.

### pump()

This method is called multiple times when the stream provides data.

#### 매개변수

- `done`: `boolean` - True when reading data is complete.
- `value`: `Uint8Array` - Chunk of data read from a stream.

#### 반환

`Promise|null`: Return new pump Promise or null when no more data is available.

### readFile()

Attempt to read file from an available data buffer

#### 반환

`boolean`: True if file was successfully read and more data is potentially available for

