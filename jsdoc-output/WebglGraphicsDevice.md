# WebglGraphicsDevice

**카테고리:** Graphics

## 속성

### gl

**타입:** `WebGL2RenderingContext`

## 메서드

### 생성자

#### 매개변수

- `canvas`: `HTMLCanvasElement` - The canvas to which the graphics device will render.
- `options` (선택사항): `object` - Options passed when creating the WebGL context.
- `options.alpha` (선택사항): `boolean` - Boolean that indicates if the canvas contains an
- `options.depth` (선택사항): `boolean` - Boolean that indicates that the drawing buffer is
- `options.stencil` (선택사항): `boolean` - Boolean that indicates that the drawing buffer is
- `options.antialias` (선택사항): `boolean` - Boolean that indicates whether or not to perform
- `options.premultipliedAlpha` (선택사항): `boolean` - Boolean that indicates that the page
- `options.preserveDrawingBuffer` (선택사항): `boolean` - If the value is true the buffers will not
- `options.powerPreference` (선택사항): `'default'|'high-performance'|'low-power'` - A hint to the
- `options.failIfMajorPerformanceCaveat` (선택사항): `boolean` - Boolean that indicates if a
- `options.desynchronized` (선택사항): `boolean` - Boolean that hints the user agent to reduce the
- `options.xrCompatible` (선택사항): `boolean` - Boolean that hints to the user agent to use a
- `options.gl` (선택사항): `WebGL2RenderingContext` - The rendering context

### destroy()

Destroy the graphics device.

### getPrecision()

Query the precision supported by ints and floats in vertex and fragment shaders. Note that getShaderPrecisionFormat is not guaranteed to be present (such as some instances of the default Android browser). In this case, assume highp is available.

#### 반환

`"highp"|"mediump"|"lowp"`: The highest precision supported by the WebGL context.

### initializeExtensions()

Initialize the extensions provided by the WebGL context.

### initializeCapabilities()

Query the capabilities of the WebGL context.

### initializeRenderState()

Set the initial render state on the WebGL context.

### loseContext()

Called when the WebGL context was lost. It releases all context related resources.

### restoreContext()

Called when the WebGL context is restored. It reinitializes all context related resources.

### setViewport()

Set the active rectangle for rendering on the specified device.

#### 매개변수

- `x`: `number` - The pixel space x-coordinate of the bottom left corner of the viewport.
- `y`: `number` - The pixel space y-coordinate of the bottom left corner of the viewport.
- `w`: `number` - The width of the viewport in pixels.
- `h`: `number` - The height of the viewport in pixels.

### setScissor()

Set the active scissor rectangle on the specified device.

#### 매개변수

- `x`: `number` - The pixel space x-coordinate of the bottom left corner of the scissor rectangle.
- `y`: `number` - The pixel space y-coordinate of the bottom left corner of the scissor rectangle.
- `w`: `number` - The width of the scissor rectangle in pixels.
- `h`: `number` - The height of the scissor rectangle in pixels.

### setFramebuffer()

Binds the specified framebuffer object.

#### 매개변수

- `fb`: `WebGLFramebuffer | null` - The framebuffer to bind.

### copyRenderTarget()

Copies source render target into destination render target. Mostly used by post-effects.

#### 매개변수

- `source` (선택사항): `RenderTarget` - The source render target. Defaults to frame buffer.
- `dest` (선택사항): `RenderTarget` - The destination render target. Defaults to frame buffer.
- `color` (선택사항): `boolean` - If true, will copy the color buffer. Defaults to false.
- `depth` (선택사항): `boolean` - If true, will copy the depth buffer. Defaults to false.

#### 반환

`boolean`: True if the copy was successful, false otherwise.

### startRenderPass()

Start a render pass.

#### 매개변수

- `renderPass`: `RenderPass` - The render pass to start.

### endRenderPass()

End a render pass.

#### 매개변수

- `renderPass`: `RenderPass` - The render pass to end.

### updateBegin()

Marks the beginning of a block of rendering. Internally, this function binds the render target currently set on the device. This function should be matched with a call to {@link GraphicsDevice#updateEnd}. Calls to {@link GraphicsDevice#updateBegin} and {@link GraphicsDevice#updateEnd} must not be nested.

### updateEnd()

Marks the end of a block of rendering. This function should be called after a matching call to {@link GraphicsDevice#updateBegin}. Calls to {@link GraphicsDevice#updateBegin} and {@link GraphicsDevice#updateEnd} must not be nested.

### setUnpackFlipY()

Updates a texture's vertical flip.

#### 매개변수

- `flipY`: `boolean` - True to flip the texture vertically.

### setUnpackPremultiplyAlpha()

Updates a texture to have its RGB channels premultiplied by its alpha channel or not.

#### 매개변수

- `premultiplyAlpha`: `boolean` - True to premultiply the alpha channel against the RGB

### activeTexture()

Activate the specified texture unit.

#### 매개변수

- `textureUnit`: `number` - The texture unit to activate.

### bindTexture()

If the texture is not already bound on the currently active texture unit, bind it.

#### 매개변수

- `texture`: `Texture` - The texture to bind.

### bindTextureOnUnit()

If the texture is not bound on the specified texture unit, active the texture unit and bind the texture to it.

#### 매개변수

- `texture`: `Texture` - The texture to bind.
- `textureUnit`: `number` - The texture unit to activate and bind the texture to.

### setTextureParameters()

Update the texture parameters for a given texture if they have changed.

#### 매개변수

- `texture`: `Texture` - The texture to update.

### setTexture()

Sets the specified texture on the specified texture unit.

#### 매개변수

- `texture`: `Texture` - The texture to set.
- `textureUnit`: `number` - The texture unit to set the texture on.

### clear()

Clears the frame buffer of the currently set render target.

#### 매개변수

- `options` (선택사항): `object` - Optional options object that controls the behavior of the clear
- `options.color` (선택사항): `number[]` - The color to clear the color buffer to in the range 0 to
- `options.depth` (선택사항): `number` - The depth value to clear the depth buffer to in the
- `options.flags` (선택사항): `number` - The buffers to clear (the types being color, depth and
- `options.stencil` (선택사항): `number` - The stencil value to clear the stencil buffer to.

#### 예제

```javascript
// Clear color buffer to black and depth buffer to 1
device.clear();

// Clear just the color buffer to red
device.clear({
color: [1, 0, 0, 1],
flags: pc.CLEARFLAG_COLOR
});

// Clear color buffer to yellow and depth to 1.0
device.clear({
color: [1, 1, 0, 1],
depth: 1,
flags: pc.CLEARFLAG_COLOR | pc.CLEARFLAG_DEPTH
});
```

### readPixels()

Reads a block of pixels from a specified rectangle of the current color framebuffer into an ArrayBufferView object.

#### 매개변수

- `x`: `number` - The x-coordinate of the rectangle's lower-left corner.
- `y`: `number` - The y-coordinate of the rectangle's lower-left corner.
- `w`: `number` - The width of the rectangle, in pixels.
- `h`: `number` - The height of the rectangle, in pixels.
- `pixels`: `ArrayBufferView` - The ArrayBufferView object that holds the returned pixel

### setAlphaToCoverage()

Asynchronously reads a block of pixels from a specified rectangle of the current color framebuffer into an ArrayBufferView object.

#### 매개변수

- `x`: `number` - The x-coordinate of the rectangle's lower-left corner.
- `y`: `number` - The y-coordinate of the rectangle's lower-left corner.
- `w`: `number` - The width of the rectangle, in pixels.
- `h`: `number` - The height of the rectangle, in pixels.
- `pixels`: `ArrayBufferView` - The ArrayBufferView object that holds the returned pixel
- `state`: `boolean` - True to enable alpha to coverage and false to disable it.

### setTransformFeedbackBuffer()

Sets the output vertex buffer. It will be written to by a shader with transform feedback varyings.

#### 매개변수

- `tf`: `VertexBuffer` - The output vertex buffer.

### setRaster()

Toggles the rasterization render state. Useful with transform feedback, when you only need to process the data without drawing.

#### 매개변수

- `on`: `boolean` - True to enable rasterization and false to disable it.

### setBlendColor()

Set the source and destination blending factors.

#### 매개변수

- `r`: `number` - The red component in the range of 0 to 1. Default value is 0.
- `g`: `number` - The green component in the range of 0 to 1. Default value is 0.
- `b`: `number` - The blue component in the range of 0 to 1. Default value is 0.
- `a`: `number` - The alpha component in the range of 0 to 1. Default value is 0.

### setShader()

Sets the active shader to be used during subsequent draw calls.

#### 매개변수

- `shader`: `Shader` - The shader to assign to the device.
- `asyncCompile` (선택사항): `boolean` - If true, rendering will be skipped until the shader is

### clearVertexArrayObjectCache()

Frees memory from all vertex array objects ever allocated with this device.

