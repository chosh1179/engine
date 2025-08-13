# GraphicsDevice

**카테고리:** Graphics

## 속성

### canvas

**타입:** `HTMLCanvasElement`

### backBufferFormat

**타입:** `RenderTarget|null`

The render target representing the main back-buffer.

### scope

**타입:** `boolean`

True if the back buffer should use anti-aliasing.

### maxAnisotropy

**타입:** `number`

The maximum number of indirect draw calls that can be used within a single frame. Used on WebGPU only. This needs to be adjusted based on the maximum number of draw calls that can be used within a single frame. Defaults to 1024.

### maxCubeMapSize

**타입:** `number`

The maximum supported dimension of a cube map.

### maxTextureSize

**타입:** `number`

The maximum supported dimension of a texture.

### maxVolumeSize

**타입:** `number`

The maximum supported dimension of a 3D texture (any axis).

### precision

**타입:** `number`

The maximum supported number of color buffers attached to a render target.

### samples

**타입:** `number`

The number of hardware anti-aliasing samples used by the frame buffer.

### supportsStencil

**타입:** `number`

The maximum supported number of hardware anti-aliasing samples.

### renderPassIndex

**타입:** `boolean`

True if the device supports compute shaders.

### textureFloatRenderable

**타입:** `boolean`

True if the device supports uniform buffers.

### textureHalfFloatRenderable

**타입:** `boolean`

True if 16-bit floating-point textures can be used as a frame buffer.

### quadVertexBuffer

**타입:** `boolean`

True if small-float textures with format {@link PIXELFORMAT_111110F} can be used as a frame buffer. This is always true on WebGL2, but optional on WebGPU device.

### dynamicBuffers

**타입:** `DynamicBuffers`

An object representing current blend state

### gpuProfiler

**타입:** `GpuProfiler`

The GPU profiler.

## 메서드

### postInit()

#### 예제

```javascript
graphicsDevice.on('resizecanvas', (width, height) => {
console.log(`The canvas was resized to ${width}x${height}`);
});
```

### initCapsDefines()

Initialize the map of device capabilities, which are supplied to shaders as defines.

### destroy()

Destroy the graphics device.

### loseContext()

Called when the device context was lost. It releases all context related resources.

### restoreContext()

Called when the device context is restored. It reinitializes all context related resources.

### setStencilState()

Sets the specified stencil state. If both stencilFront and stencilBack are null, stencil operation is disabled.

#### 매개변수

- `stencilFront` (선택사항): `StencilParameters` - The front stencil parameters. Defaults to
- `stencilBack` (선택사항): `StencilParameters` - The back stencil parameters. Defaults to

### setBlendState()

Sets the specified blend state.

#### 매개변수

- `blendState`: `BlendState` - New blend state.

### setBlendColor()

Sets the constant blend color and alpha values used with {@link BLENDMODE_CONSTANT} and {@link BLENDMODE_ONE_MINUS_CONSTANT} factors specified in {@link BlendState}. Defaults to [0, 0, 0, 0].

#### 매개변수

- `r`: `number` - The value for red.
- `g`: `number` - The value for green.
- `b`: `number` - The value for blue.
- `a`: `number` - The value for alpha.

### setDepthState()

Sets the specified depth state.

#### 매개변수

- `depthState`: `DepthState` - New depth state.

### setCullMode()

Controls how triangles are culled based on their face direction. The default cull mode is {@link CULLFACE_BACK}.

#### 매개변수

- `cullMode`: `number` - The cull mode to set. Can be:

### setRenderTarget()

Sets the specified render target on the device. If null is passed as a parameter, the back buffer becomes the current target for all rendering operations.

#### 매개변수

- `renderTarget`: `RenderTarget|null` - The render target to activate.

#### 예제

```javascript
// Set a render target to receive all rendering output
device.setRenderTarget(renderTarget);

// Set the back buffer to receive all rendering output
device.setRenderTarget(null);
```

### setVertexBuffer()

Sets the current vertex buffer on the graphics device. For subsequent draw calls, the specified vertex buffer(s) will be used to provide vertex data for any primitives.

#### 매개변수

- `vertexBuffer`: `VertexBuffer` - The vertex buffer to assign to the device.

### clearVertexBuffer()

Clears the vertex buffer set on the graphics device. This is called automatically by the renderer.

### getIndirectDrawSlot()

Retrieves the available slot in the {@link indirectDrawBuffer} used for indirect rendering, which can be utilized by a {@link Compute} shader to generate indirect draw parameters and by {@link MeshInstance#setIndirect} to configure indirect draw calls.

#### 반환

`number`: - The slot used for indirect rendering.

### getRenderTarget()

Returns the buffer used to store arguments for indirect draw calls. The size of the buffer is controlled by the {@link maxIndirectDrawCount} property. This buffer can be passed to a {@link Compute} shader along with a slot obtained by calling {@link getIndirectDrawSlot}, in order to prepare indirect draw parameters. Also see {@link MeshInstance#setIndirect}. Only available on WebGPU, returns null on other platforms.

#### 반환

`RenderTarget`: The current render target.

#### 예제

```javascript
// Get the current render target
const renderTarget = device.getRenderTarget();
```

### initRenderTarget()

Initialize render target before it can be used.

#### 매개변수

- `target`: `RenderTarget` - The render target to be initialized.

### draw()

Submits a graphical primitive to the hardware for immediate rendering.

#### 매개변수

- `primitive`: `object` - Primitive object describing how to submit current vertex/index
- `primitive.type`: `number` - The type of primitive to render. Can be:
- `primitive.base`: `number` - The offset of the first index or vertex to dispatch in the
- `primitive.count`: `number` - The number of indices or vertices to dispatch in the draw
- `primitive.indexed` (선택사항): `boolean` - True to interpret the primitive as indexed, thereby
- `indexBuffer` (선택사항): `IndexBuffer` - The index buffer to use for the draw call.
- `numInstances` (선택사항): `number` - The number of instances to render when using instancing.
- `indirectSlot` (선택사항): `number` - The slot of the indirect buffer to use for the draw call.
- `first` (선택사항): `boolean` - True if this is the first draw call in a sequence of draw calls.
- `last` (선택사항): `boolean` - True if this is the last draw call in a sequence of draw calls.

#### 예제

```javascript
// Render a single, unindexed triangle
device.draw({
type: pc.PRIMITIVE_TRIANGLES,
base: 0,
count: 3,
indexed: false
});
```

### _isBrowserInterface()

Reports whether a texture source is a canvas, image, video or ImageBitmap.

#### 매개변수

- `texture`: `*` - Texture source data.

#### 반환

`boolean`: True if the texture is a canvas, image, video or ImageBitmap and false

### resizeCanvas()

Sets the width and height of the canvas, then fires the `resizecanvas` event. Note that the specified width and height values will be multiplied by the value of {@link GraphicsDevice#maxPixelRatio} to give the final resultant width and height for the canvas.

#### 매개변수

- `width`: `number` - The new width of the canvas.
- `height`: `number` - The new height of the canvas.

### setResolution()

Sets the width and height of the canvas, then fires the `resizecanvas` event. Note that the value of {@link GraphicsDevice#maxPixelRatio} is ignored.

#### 매개변수

- `width`: `number` - The new width of the canvas.
- `height`: `number` - The new height of the canvas.

### frameStart()

Width of the back buffer in pixels.

### frameEnd()

Function which executes at the end of the frame. This should not be called manually, as it is handled by the AppBase instance.

### computeDispatch()

Dispatch multiple compute shaders inside a single compute shader pass.

#### 매개변수

- `computes`: `Array<Compute>` - An array of compute shaders to dispatch.
- `name` (선택사항): `string` - The name of the dispatch, used for debugging and reporting only.

### getRenderableHdrFormat()

Get a renderable HDR pixel format supported by the graphics device. Note: - When the `filterable` parameter is set to false, this function returns one of the supported formats on the majority of devices apart from some very old iOS and Android devices (99%). - When the `filterable` parameter is set to true, the function returns a format on a considerably lower number of devices (70%).

#### 매개변수

- `formats` (선택사항): `number[]` - An array of pixel formats to check for support. Can contain:
- `filterable` (선택사항): `boolean` - If true, the format also needs to be filterable. Defaults to
- `samples` (선택사항): `number` - The number of samples to check for. Some formats are not

#### 반환

`number|undefined`: The first supported renderable HDR format or undefined if none is

### validateAttributes()

Validate that all attributes required by the shader are present in the currently assigned vertex buffers.

#### 매개변수

- `shader`: `Shader` - The shader to validate.
- `vb0Format`: `VertexFormat` - The format of the first vertex buffer.
- `vb1Format`: `VertexFormat` - The format of the second vertex buffer.

