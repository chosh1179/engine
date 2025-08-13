# ReadStream

Helper class for organized reading of memory.

## 속성

### arraybuffer

**타입:** `ArrayBuffer`

Helper class for organized reading of memory.

## 메서드

### 생성자

Helper class for organized reading of memory.

#### 매개변수

- `arraybuffer`: `ArrayBuffer` - The buffer to read from.

### reset()

The number of bytes remaining to be read.

#### 매개변수

- `offset`: `number` - The new offset.

### skip()

Skips a number of bytes.

#### 매개변수

- `bytes`: `number` - The number of bytes to skip.

### align()

Aligns the offset to a multiple of a number of bytes.

#### 매개변수

- `bytes`: `number` - The number of bytes to align to.

### _inc()

Increments the offset by the specified number of bytes and returns the previous offset.

#### 매개변수

- `amount`: `number` - The number of bytes to increment by.

#### 반환

`number`: The previous offset.

### readChar()

Reads a single character.

#### 반환

`string`: The character.

### readChars()

Reads a string of a given length.

#### 매개변수

- `numChars`: `number` - The number of characters to read.

#### 반환

`string`: The string.

### readU8()

Read an unsigned 8-bit integer.

#### 반환

`number`: The integer.

### readU16()

Read an unsigned 16-bit integer.

#### 반환

`number`: The integer.

### readU32()

Read an unsigned 32-bit integer.

#### 반환

`number`: The integer.

### readU64()

Read an unsigned 64-bit integer.

#### 반환

`number`: The integer.

### readU32be()

Read a big endian unsigned 32-bit integer.

#### 반환

`number`: The integer.

### readArray()

Read unsigned 8-bit integers into an array.

#### 매개변수

- `result`: `number[]` - The array to read into.

### readLine()

Read a line of text from the stream.

#### 반환

`string`: The line of text.

