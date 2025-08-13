# ForwardRenderer

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used by the renderer.
- `scene`: `Scene` - The scene.

### dispatchGlobalLights()

#### 매개변수

- `scene`: `Scene` - The scene.

### renderForwardLayer()

Forward render mesh instances on a specified layer, using a camera and a render target. Shaders used are based on the shaderPass provided, with optional clustered lighting support.

#### 매개변수

- `camera`: `Camera` - The camera.
- `renderTarget`: `RenderTarget|undefined` - The render target.
- `layer`: `Layer` - The layer.
- `transparent`: `boolean` - True if transparent sublayer should be rendered, opaque
- `shaderPass`: `number` - A type of shader to use during rendering.
- `viewBindGroups`: `BindGroup[]` - An array storing the view level bing groups (can be
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.clearColor` (선택사항): `boolean` - True if the color buffer should be cleared.
- `options.clearDepth` (선택사항): `boolean` - True if the depth buffer should be cleared.
- `options.clearStencil` (선택사항): `boolean` - True if the stencil buffer should be cleared.
- `options.lightClusters` (선택사항): `WorldClusters` - The world clusters object to be used for
- `options.meshInstances` (선택사항): `MeshInstance[]` - The mesh instances to be rendered. Use
- `options.splitLights` (선택사항): `object` - The split lights to be used for clustered lighting.

### buildFrameGraph()

Builds a frame graph for the rendering of the whole frame.

#### 매개변수

- `frameGraph`: `FrameGraph` - The frame-graph that is built.
- `layerComposition`: `LayerComposition` - The layer composition used to build the frame

### addMainRenderPass()

#### 매개변수

- `frameGraph`: `FrameGraph` - The frame graph.
- `layerComposition`: `LayerComposition` - The layer composition.

### update()

#### 매개변수

- `comp`: `LayerComposition` - The layer composition.

