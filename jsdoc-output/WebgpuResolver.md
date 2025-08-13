# WebgpuResolver

## 속성

### device

**타입:** `WebgpuGraphicsDevice`

## 메서드

### getPipeline()

#### 매개변수

- `format`: `GPUTextureFormat` - Texture format.

#### 반환

`GPURenderPipeline`: Pipeline for the given format.

### createPipeline()

#### 매개변수

- `format`: `GPUTextureFormat` - Texture format.

#### 반환

`GPURenderPipeline`: Pipeline for the given format.

### resolveDepth()

#### 매개변수

- `commandEncoder`: `GPUCommandEncoder` - Command encoder to use for the resolve.
- `sourceTexture`: `GPUTexture` - Source multi-sampled depth texture to resolve.
- `destinationTexture`: `GPUTexture` - Destination depth texture to resolve to.

