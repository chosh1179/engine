# WebgpuTexture

## 속성

### gpuTexture

**타입:** `GPUTexture`

### view

**타입:** `GPUTextureView`

### desc

**타입:** `GPUSampler[]`

An array of samplers, addressed by SAMPLETYPE_*** constant, allowing texture to be sampled using different samplers. Most textures are sampled as interpolated floats, but some can additionally be sampled using non-interpolated floats (raw data) or compare sampling (shadow maps).

### format

**타입:** `GPUTextureFormat`

## 메서드

### getView()

#### 매개변수

- `device`: `any` - The Graphics Device.

#### 반환

`any`: - Returns the view.

### getSampler()

#### 매개변수

- `device`: `any` - The Graphics Device.
- `sampleType` (선택사항): `number` - A sample type for the sampler, SAMPLETYPE_*** constant. If not

#### 반환

`any`: - Returns the sampler.

### uploadImmediate()

#### 매개변수

- `device`: `WebgpuGraphicsDevice` - The graphics device.
- `texture`: `Texture` - The texture.

### uploadData()

#### 매개변수

- `device`: `WebgpuGraphicsDevice` - The graphics

