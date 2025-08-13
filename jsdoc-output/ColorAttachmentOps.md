# ColorAttachmentOps

## 속성

### _name

**타입:** `boolean`

### device

**타입:** `GraphicsDevice`

The graphics device.

### renderTarget

**타입:** `boolean`

True if the render pass is enabled.

### _options

The options specified when the render target was initialized.

### depthStencilOps

**타입:** `number`

Number of samples. 0 if no render target, otherwise number of samples from the render target, or the main framebuffer if render target is null.

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The

### init()

#### 매개변수

- `renderTarget` (선택사항): `RenderTarget|null` - The render target to render into (output). This
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.resizeSource` (선택사항): `Texture` - A texture to use as a source for the automatic
- `options.scaleX` (선택사항): `number` - The scale factor for the render target width. Defaults to 1.
- `options.scaleY` (선택사항): `number` - The scale factor for the render target height. Defaults to 1.

### setClearColor()

Mark render pass as clearing the full color buffer.

#### 매개변수

- `color`: `Color|undefined` - The color to clear to, or undefined to preserve the existing

### setClearDepth()

Mark render pass as clearing the full depth buffer.

#### 매개변수

- `depthValue`: `number|undefined` - The depth value to clear to, or undefined to preserve

### setClearStencil()

Mark render pass as clearing the full stencil buffer.

#### 매개변수

- `stencilValue`: `number|undefined` - The stencil value to clear to, or undefined to

### render()

Render the render pass

