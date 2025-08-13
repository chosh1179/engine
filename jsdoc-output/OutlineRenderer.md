# OutlineRenderer

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application.
- `renderingLayer` (선택사항): `Layer` - A layer used internally to render the outlines. If not
- `priority` (선택사항): `number` - The priority of the camera rendering the outlines. Should be

### destroy()

Destroy the outline renderer and its resources.

### addEntity()

Add an entity to the outline renderer.

#### 매개변수

- `entity`: `Entity` - The entity to add. All MeshInstance of the entity and its
- `color`: `Color` - The color of the outline.
- `recursive` (선택사항): `boolean` - Whether to add MeshInstances of the entity's descendants.

### removeEntity()

Remove an entity from the outline renderer.

#### 매개변수

- `entity`: `Entity` - The entity to remove.
- `recursive` (선택사항): `boolean` - Whether to add MeshInstances of the entity's descendants.

### frameUpdate()

Update the outline renderer. Should be called once per frame.

#### 매개변수

- `sceneCameraEntity`: `Entity` - The camera used to render the scene, which is used to provide
- `blendLayer`: `Layer` - The layer in which the outlines should be rendered.
- `blendLayerTransparent`: `boolean` - Whether the blend layer is transparent.

