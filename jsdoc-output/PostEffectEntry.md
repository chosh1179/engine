# PostEffectEntry

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application.
- `camera`: `CameraComponent` - The camera component.

### _allocateColorBuffer()

Render target where the postprocessed image needs to be rendered to. Defaults to null which is main framebuffer.

#### 매개변수

- `format`: `number` - The format of the color buffer.
- `name`: `string` - The name of the color buffer.

#### 반환

`Texture`: The color buffer texture.

### _createOffscreenTarget()

Creates a render target with the dimensions of the canvas, with an optional depth buffer.

#### 매개변수

- `useDepth`: `boolean` - Set to true to create a render target with a depth buffer.
- `hdr`: `boolean` - Use HDR render target format.

#### 반환

`RenderTarget`: The render target.

### addEffect()

Adds a post effect to the queue. If the queue is disabled adding a post effect will automatically enable the queue.

#### 매개변수

- `effect`: `PostEffect` - The post effect to add to the queue.

### removeEffect()

Removes a post effect from the queue. If the queue becomes empty it will be disabled automatically.

#### 매개변수

- `effect`: `PostEffect` - The post effect to remove.

### destroy()

Removes all the effects from the queue and disables it.

### enable()

Enables the queue and all of its effects. If there are no effects then the queue will not be enabled.

### disable()

Disables the queue and all of its effects.

### _onCanvasResized()

Handler called when the application's canvas element is resized.

#### 매개변수

- `width`: `number` - The new width of the canvas.
- `height`: `number` - The new height of the canvas.

