# GSplatCentersBuffers

## 메서드

### update()

#### 매개변수

- `splats`: `GSplatInfo[]` - The splats to update with.

#### 반환

`object`: - Data for sorter worker.

### estimateTextureSize()

Estimates the square texture size that can store all splats, using binary search to find the smallest size that fits.

#### 매개변수

- `splats`: `GSplatInfo[]` - The splats to allocate space for.
- `maxSize`: `number` - Max texture size (width and height).

#### 반환

`boolean`: - True if the texture size was found.

