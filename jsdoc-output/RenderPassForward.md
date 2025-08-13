# RenderPassForward

## 속성

### layerComposition

**타입:** `LayerComposition`

### scene

**타입:** `Scene`

### renderer

**타입:** `Renderer`

### gammaCorrection

**타입:** `RenderAction[]`

### toneMapping

**타입:** `number|undefined`

The tone mapping setting for the render pass. In not set, setting from the camera is used.

## 메서드

### addLayer()

#### 매개변수

- `cameraComponent`: `CameraComponent` - The camera component that is used to render the
- `layer`: `Layer` - The layer to be added.
- `transparent`: `boolean` - True if the layer is transparent.
- `autoClears`: `boolean` - True if the render target should be cleared based on the camera

### addLayers()

Adds layers to be rendered by this render pass, starting from the given index of the layer in the layer composition, till the end of the layer list, or till the last layer with the given id and transparency is reached (inclusive). Note that only layers that are rendered by the specified camera are added.

#### 매개변수

- `composition`: `LayerComposition` - The layer composition containing the layers to be
- `cameraComponent`: `CameraComponent` - The camera component that is used to render the
- `startIndex`: `number` - The index of the first layer to be considered for adding.
- `firstLayerClears`: `boolean` - True if the first layer added should clear the render
- `lastLayerId` (선택사항): `number` - The id of the last layer to be added. If not specified, all
- `lastLayerIsTransparent` (선택사항): `boolean` - True if the last layer to be added is transparent.

#### 반환

`number`: Returns the index of last layer added.

### renderRenderAction()

#### 매개변수

- `renderAction`: `RenderAction` - The render action.
- `firstRenderAction`: `boolean` - True if this is the first render action in the render pass.

