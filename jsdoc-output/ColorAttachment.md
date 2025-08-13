# ColorAttachment

## 속성

### format

**타입:** `GPUTextureFormat`

### multisampledBuffer

**타입:** `GPUTexture`

### format

**타입:** `GPUTextureFormat`

Private class storing info about depth-stencil buffer.

### multisampledDepthBufferKey

**타입:** `GPUTexture|null`

### key

**타입:** `boolean`

## 메서드

### 생성자

#### 매개변수

- `gpuFormat`: `string` - The WebGPU format (GPUTextureFormat).

### 생성자

A WebGPU implementation of the RenderTarget.

#### 매개변수

- `renderTarget`: `RenderTarget` - The render target owning this implementation.

### destroy()

Release associated resources. Note that this needs to leave this instance in a state where it can be re-initialized again, which is used by render target resizing.

#### 매개변수

- `device`: `WebgpuGraphicsDevice` - The graphics device.

### assignColorTexture()

Assign a color buffer. This allows the color buffer of the main framebuffer to be swapped each frame to a buffer provided by the context.

#### 매개변수

- `device`: `WebgpuGraphicsDevice` - The WebGPU graphics device.
- `gpuTexture`: `any` - The color buffer.

### init()

Initialize render target for rendering one time.

#### 매개변수

- `device`: `WebgpuGraphicsDevice` - The graphics device.
- `renderTarget`: `RenderTarget` - The render target.

### initColor()

#### 매개변수

- `device`: `WebgpuGraphicsDevice` - The graphics device.
- `wgpu`: `GPUDevice` - The WebGPU device.
- `renderTarget`: `RenderTarget` - The render target.
- `index`: `number` - The color buffer index.

#### 반환

`GPURenderPassColorAttachment`: The color attachment.

### setupForRenderPass()

Update WebGPU render pass descriptor by RenderPass settings.

#### 매개변수

- `renderPass`: `RenderPass` - The render pass to start.
- `renderTarget`: `RenderTarget` - The render target to render to.

