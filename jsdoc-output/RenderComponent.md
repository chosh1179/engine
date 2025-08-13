# RenderComponent

**카테고리:** Graphics

## 속성

### _assetReference

**타입:** `'asset'|'box'|'capsule'|'cone'|'cylinder'|'plane'|'sphere'|'torus'`

### _material

**타입:** `AssetReference[]`

## 메서드

### 생성자

#### 매개변수

- `system`: `RenderComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

### assignAsset()

Sets the render style of this component's {@link MeshInstance}s. Can be: - {@link RENDERSTYLE_SOLID} - {@link RENDERSTYLE_WIREFRAME} - {@link RENDERSTYLE_POINTS} Defaults to {@link RENDERSTYLE_SOLID}.

#### 매개변수

- `asset`: `Asset|number` - The render asset or asset id to assign.

### destroyMeshInstances()

Sets the root bone entity (or entity guid) for the render component.

### hide()

Stop rendering {@link MeshInstance}s without removing them from the scene hierarchy. This method sets the {@link MeshInstance#visible} property of every MeshInstance to false. Note, this does not remove the mesh instances from the scene hierarchy or draw call list. So the render component still incurs some CPU overhead.

### show()

Enable rendering of the component's {@link MeshInstance}s if hidden using {@link RenderComponent#hide}. This method sets the {@link MeshInstance#visible} property on all mesh instances to true.

