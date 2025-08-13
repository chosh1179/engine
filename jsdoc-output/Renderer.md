# Renderer

## 속성

### scene

**타입:** `boolean`

### worldClustersAllocator

**타입:** `Set<MeshInstance>`

A set of visible mesh instances which need further processing before being rendered, e.g. skinning or morphing. Extracted during culling.

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used by the renderer.
- `scene`: `Scene` - The scene.

### setupViewport()

Set up the viewport and the scissor for camera rendering.

#### 매개변수

- `camera`: `Camera` - The camera containing the viewport information.
- `renderTarget` (선택사항): `RenderTarget` - The render target. NULL for the default one.

### clear()

Clears the active render target. If the viewport is already set up, only its area is cleared.

#### 매개변수

- `camera`: `Camera` - The camera supplying the value to clear to.
- `clearColor` (선택사항): `boolean` - True if the color buffer should be cleared. Uses the value
- `clearDepth` (선택사항): `boolean` - True if the depth buffer should be cleared. Uses the value
- `clearStencil` (선택사항): `boolean` - True if the stencil buffer should be cleared. Uses the

### updateGpuSkinMatrices()

Update skin matrices ahead of rendering.

#### 매개변수

- `drawCalls`: `MeshInstance[]|Set<MeshInstance>` - MeshInstances containing skinInstance.

### updateMorphing()

Update morphing ahead of rendering.

#### 매개변수

- `drawCalls`: `MeshInstance[]|Set<MeshInstance>` - MeshInstances containing morphInstance.

### updateGSplats()

Update gsplats ahead of rendering.

#### 매개변수

- `drawCalls`: `MeshInstance[]|Set<MeshInstance>` - MeshInstances containing gsplatInstances.

### gpuUpdate()

Update draw calls ahead of rendering.

#### 매개변수

- `drawCalls`: `MeshInstance[]|Set<MeshInstance>` - MeshInstances requiring updates.

### setupViewUniforms()

Set up uniforms for an XR view.

### cull()

#### 매개변수

- `camera`: `Camera` - The camera used for culling.
- `drawCalls`: `MeshInstance[]` - Draw calls to cull.
- `culledInstances`: `CulledInstances` - Stores culled instances.

### cullShadowmaps()

Shadow map culling for directional and visible local lights visible meshInstances are collected into light._renderData, and are marked as visible for directional lights also shadow camera matrix is set up.

#### 매개변수

- `comp`: `LayerComposition` - The layer composition.

### cullComposition()

visibility culling of lights, meshInstances, shadows casters. Also applies `meshInstance.visible`.

#### 매개변수

- `comp`: `LayerComposition` - The layer composition.

### updateShaders()

#### 매개변수

- `drawCalls`: `MeshInstance[]` - Mesh instances.
- `onlyLitShaders`: `boolean` - Limits the update to shaders affected by lighting.

### beginFrame()

#### 매개변수

- `comp`: `LayerComposition` - The layer composition to update.

### updateLayerComposition()

Updates the layer composition for rendering.

#### 매개변수

- `comp`: `LayerComposition` - The layer composition to update.

