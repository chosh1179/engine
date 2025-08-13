# UsedBuffer

## 속성

### gpuBuffer

**타입:** `DynamicBuffer`

### offset

**타입:** `number`

The beginning position of the used area that needs to be copied from staging to to the GPU buffer.

### size

**타입:** `number`

Used byte size of the buffer, from the offset.

### storage

**타입:** `Int32Array`

A container for storing the return values of an allocation function.

### gpuBuffer

**타입:** `DynamicBuffer`

The gpu buffer this allocation will be copied to.

### offset

**타입:** `number`

Offset in the gpuBuffer where the data will be copied to.

### bufferSize

**타입:** `number`

The DynamicBuffers class provides a dynamic memory allocation system for uniform buffer data, particularly for non-persistent uniform buffers. This class utilizes a bump allocator to efficiently allocate aligned memory space from a set of large buffers managed internally. To utilize this system, the user writes data to CPU-accessible staging buffers. When submitting command buffers that require these buffers, the system automatically uploads the data to the GPU buffers. This approach ensures efficient memory management and smooth data transfer between the CPU and GPU.

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `bufferSize`: `number` - The size of the underlying large buffers.
- `bufferAlignment`: `number` - Alignment of each allocation.

### destroy()

Destroy the system of dynamic buffers.

### alloc()

Allocate an aligned space of the given size from a dynamic buffer.

#### 매개변수

- `allocation`: `DynamicBufferAllocation` - The allocation info to fill.
- `size`: `number` - The size of the allocation.

