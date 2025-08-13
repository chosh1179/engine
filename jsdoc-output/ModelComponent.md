# ModelComponent

**카테고리:** Graphics

## 속성

### _material

**타입:** `'asset'|'box'|'capsule'|'cone'|'cylinder'|'plane'|'sphere'|'torus'`

## 메서드

### 생성자

#### 매개변수

- `system`: `ModelComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

### onLayersChanged()

Sets the array of mesh instances contained in the component's model.

#### 매개변수

- `oldComp`: `LayerComposition` - The old layer composition.
- `newComp`: `LayerComposition` - The new layer composition.

### onLayerAdded()

#### 매개변수

- `layer`: `Layer` - The layer that was added.

### onLayerRemoved()

#### 매개변수

- `layer`: `Layer` - The layer that was removed.

### _setMaterialEvent()

#### 매개변수

- `index`: `number` - The index of the mesh instance.
- `event`: `string` - The event name.
- `id`: `number` - The asset id.
- `handler`: `*` - The handler function to be bound to the specified event.

### _getAssetByIdOrPath()

#### 매개변수

- `idOrPath`: `string` - The asset id or path.

#### 반환

`Asset|null`: The asset.

### _getMaterialAssetUrl()

#### 매개변수

- `path`: `string` - The path of the model asset.

#### 반환

`string|null`: The model asset URL or null if the asset is not in the registry.

### _loadAndSetMeshInstanceMaterial()

#### 매개변수

- `materialAsset`: `Asset` - The material asset to load.
- `meshInstance`: `MeshInstance` - The mesh instance to assign the material to.
- `index`: `number` - The index of the mesh instance.

### hide()

Stop rendering model without removing it from the scene hierarchy. This method sets the {@link MeshInstance#visible} property of every MeshInstance in the model to false Note, this does not remove the model or mesh instances from the scene hierarchy or draw call list. So the model component still incurs some CPU overhead.

#### 예제

```javascript
this.timer = 0;
this.visible = true;
// ...
// blink model every 0.1 seconds
this.timer += dt;
if (this.timer > 0.1) {
if (!this.visible) {
this.entity.model.show();
this.visible = true;
} else {
this.entity.model.hide();
this.visible = false;
}
this.timer = 0;
}
```

### show()

Enable rendering of the model if hidden using {@link ModelComponent#hide}. This method sets all the {@link MeshInstance#visible} property on all mesh instances to true.

### _bindMaterialAsset()

#### 매개변수

- `asset`: `Asset` - The material asset to bind events to.

### _unbindMaterialAsset()

#### 매개변수

- `asset`: `Asset` - The material asset to unbind events from.

### _onMaterialAssetAdd()

#### 매개변수

- `asset`: `Asset` - The material asset on which an asset add event has been fired.

### _onMaterialAssetLoad()

#### 매개변수

- `asset`: `Asset` - The material asset on which an asset load event has been fired.

### _onMaterialAssetUnload()

#### 매개변수

- `asset`: `Asset` - The material asset on which an asset unload event has been fired.

### _onMaterialAssetRemove()

#### 매개변수

- `asset`: `Asset` - The material asset on which an asset remove event has been fired.

### _onMaterialAssetChange()

#### 매개변수

- `asset`: `Asset` - The material asset on which an asset change event has been fired.

### _bindModelAsset()

#### 매개변수

- `asset`: `Asset` - The model asset to bind events to.

### _unbindModelAsset()

#### 매개변수

- `asset`: `Asset` - The model asset to unbind events from.

### _onModelAssetAdded()

#### 매개변수

- `asset`: `Asset` - The model asset on which an asset add event has been fired.

### _onModelAssetLoad()

#### 매개변수

- `asset`: `Asset` - The model asset on which an asset load event has been fired.

### _onModelAssetUnload()

#### 매개변수

- `asset`: `Asset` - The model asset on which an asset unload event has been fired.

### _onModelAssetChange()

#### 매개변수

- `asset`: `Asset` - The model asset on which an asset change event has been fired.
- `attr`: `string` - The attribute that was changed.
- `_new`: `*` - The new value of the attribute.
- `_old`: `*` - The old value of the attribute.

### _onModelAssetRemove()

#### 매개변수

- `asset`: `Asset` - The model asset on which an asset remove event has been fired.

### _setMaterial()

#### 매개변수

- `material`: `Material` - The material to be set.

