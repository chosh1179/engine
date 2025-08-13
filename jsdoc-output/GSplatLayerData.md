# GSplatLayerData

## 속성

### gsplatManager

**타입:** `GSplatManager`

### device

**타입:** `Map<Layer, GSplatLayerData>`

### assetLoader

**타입:** `Map<Camera, GSplatCameraData>`

Per camera data.

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `director`: `GSplatDirector` - The director.
- `layer`: `Layer` - The layer.
- `cameraNode`: `GraphNode` - The camera node.

### 생성자

Per camera data the director keeps track of.

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `assetLoader`: `GSplatAssetLoaderBase` - The asset loader.

### update()

Updates the director for the given layer composition cameras and layers.

#### 매개변수

- `comp`: `LayerComposition` - The layer composition.

