# RenderTarget

**카테고리:** Graphics

## 속성

### name

**타입:** `string`

### _device

**타입:** `GraphicsDevice`

### _colorBuffer

**타입:** `Texture`

### _colorBuffers

**타입:** `Texture[]`

### _depthBuffer

**타입:** `Texture`

### _depth

**타입:** `boolean`

### _stencil

**타입:** `boolean`

### _samples

**타입:** `number`

### _face

**타입:** `number`

### _mipLevel

**타입:** `number`

### _mipmaps

**타입:** `boolean`

True if the mipmaps should be automatically generated for the color buffer(s) if it contains a mip chain.

## 메서드

### 생성자

#### 매개변수

- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.autoResolve` (선택사항): `boolean` - If samples > 1, enables or disables automatic MSAA
- `options.colorBuffer` (선택사항): `Texture` - The texture that this render target will treat as a
- `options.colorBuffers` (선택사항): `Texture[]` - The textures that this render target will treat
- `options.depth` (선택사항): `boolean` - If set to true, depth buffer will be created. Defaults to
- `options.depthBuffer` (선택사항): `Texture` - The texture that this render target will treat as a
- `options.mipLevel` (선택사항): `number` - If set to a number greater than 0, the render target
- `options.face` (선택사항): `number` - If the colorBuffer parameter is a cubemap, use this option
- `options.flipY` (선택사항): `boolean` - When set to true the image will be flipped in Y. Default
- `options.name` (선택사항): `string` - The name of the render target.
- `options.samples` (선택사항): `number` - Number of hardware anti-aliasing samples. Default is 1.
- `options.stencil` (선택사항): `boolean` - If set to true, depth buffer will include stencil.

#### 예제

```javascript
// Create a 512x512x24-bit render target with a depth buffer
const colorBuffer = new pc.Texture(graphicsDevice, {
width: 512,
height: 512,
format: pc.PIXELFORMAT_RGB8
});
const renderTarget = new pc.RenderTarget({
colorBuffer: colorBuffer,
depth: true
});

// Set the render target on a camera component
camera.renderTarget = renderTarget;

// Destroy render target at a later stage. Note that the color buffer needs
// to be destroyed separately.
renderTarget.colorBuffer.destroy();
renderTarget.destroy();
camera.renderTarget = null;
```

### destroy()

Frees resources associated with this render target.

### destroyFrameBuffers()

Free device resources associated with this render target.

### destroyTextureBuffers()

Free textures associated with this render target.

### resize()

Resizes the render target to the specified width and height. Internally this resizes all the assigned texture color and depth buffers.

#### 매개변수

- `width`: `number` - The width of the render target in pixels.
- `height`: `number` - The height of the render target in pixels.

### init()

Initializes the resources associated with this render target.

### loseContext()

Called when the device context was lost. It releases all context related resources.

### resolve()

If samples > 1, resolves the anti-aliased render target (WebGL2 only). When you're rendering to an anti-aliased render target, pixels aren't written directly to the readable texture. Instead, they're first written to a MSAA buffer, where each sample for each pixel is stored independently. In order to read the results, you first need to 'resolve' the buffer - to average all samples and create a simple texture with one color per pixel. This function performs this averaging and updates the colorBuffer and the depthBuffer. If autoResolve is set to true, the resolve will happen after every rendering to this render target, otherwise you can do it manually, during the app update or similar.

#### 매개변수

- `color` (선택사항): `boolean` - Resolve color buffer. Defaults to true.
- `depth` (선택사항): `boolean` - Resolve depth buffer. Defaults to true if the render target has a

### copy()

Copies color and/or depth contents of source render target to this one. Formats, sizes and anti-aliasing samples must match. Depth buffer can only be copied on WebGL 2.0.

#### 매개변수

- `source`: `RenderTarget` - Source render target to copy from.
- `color` (선택사항): `boolean` - If true, will copy the color buffer. Defaults to false.
- `depth` (선택사항): `boolean` - If true, will copy the depth buffer. Defaults to false.

#### 반환

`boolean`: True if the copy was successful, false otherwise.

### getColorBuffer()

Number of antialiasing samples the render target uses.

#### 매개변수

- `index`: `*` - Index of the color buffer to get.

#### 반환

`Texture`: - Color buffer at the specified index.

### isColorBufferSrgb()

Depth buffer set up on the render target. Only available, if depthBuffer was set in constructor. Not available if depth property was used instead.

#### 매개변수

- `index`: `number` - The index of the color buffer.

#### 반환

`boolean`: True if the color buffer is sRGB, false otherwise.

