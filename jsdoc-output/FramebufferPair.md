# FramebufferPair

## 속성

### msaaFB

**타입:** `WebGLFramebuffer|null`

### resolveFB

**타입:** `WebGLFramebuffer|null`

Single-sampled resolve framebuffer.

### msaaDepthBufferKey

**타입:** `FramebufferPair[]`

### suppliedColorFramebuffer

The supplied single-sampled framebuffer for rendering. Undefined represents no supplied framebuffer. Null represents the default framebuffer. A value represents a user-supplied framebuffer.

## 메서드

### 생성자

#### 매개변수

- `msaaFB`: `WebGLFramebuffer` - Multi-sampled rendering framebuffer.
- `resolveFB`: `WebGLFramebuffer` - Single-sampled resolve framebuffer.

### destroy()

#### 매개변수

- `gl`: `WebGLRenderingContext` - The WebGL rendering context.

### _checkFbo()

A WebGL implementation of the RenderTarget.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `target`: `RenderTarget` - The render target.
- `type` (선택사항): `string` - An optional type string to append to the error message.

