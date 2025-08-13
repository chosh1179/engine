# Layer

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `options`: `object` - Object for passing optional arguments. These arguments are the

### incrementCounter()

A unique ID of the layer. Layer IDs are stored inside {@link ModelComponent#layers}, {@link RenderComponent#layers}, {@link CameraComponent#layers}, {@link LightComponent#layers} and {@link ElementComponent#layers} instead of names. Can be used in {@link LayerComposition#getLayerById}.

### decrementCounter()

Decrements the usage counter of this layer. Decrementing the counter from 1 to 0 will disable the layer and call {@link Layer.onDisable}.

### addGSplatPlacement()

Adds a gsplat placement to this layer.

#### 매개변수

- `placement`: `GSplatPlacement` - A placement of a gsplat.

### removeGSplatPlacement()

Removes a gsplat placement from this layer.

#### 매개변수

- `placement`: `GSplatPlacement` - A placement of a gsplat.

### addMeshInstances()

Adds an array of mesh instances to this layer.

#### 매개변수

- `meshInstances`: `MeshInstance[]` - Array of {@link MeshInstance}.
- `skipShadowCasters` (선택사항): `boolean` - Set it to true if you don't want these mesh instances

### removeMeshInstances()

Removes multiple mesh instances from this layer.

#### 매개변수

- `meshInstances`: `MeshInstance[]` - Array of {@link MeshInstance}. If they were added to
- `skipShadowCasters` (선택사항): `boolean` - Set it to true if you want to still cast shadows from

### addShadowCasters()

Adds an array of mesh instances to this layer, but only as shadow casters (they will not be rendered anywhere, but only cast shadows on other objects).

#### 매개변수

- `meshInstances`: `MeshInstance[]` - Array of {@link MeshInstance}.

### removeShadowCasters()

Removes multiple mesh instances from the shadow casters list of this layer, meaning they will stop casting shadows.

#### 매개변수

- `meshInstances`: `MeshInstance[]` - Array of {@link MeshInstance}. If they were added to

### clearMeshInstances()

Removes all mesh instances from this layer.

#### 매개변수

- `skipShadowCasters` (선택사항): `boolean` - Set it to true if you want to continue the existing mesh

### addLight()

Adds a light to this layer.

#### 매개변수

- `light`: `LightComponent` - A {@link LightComponent}.

### removeLight()

Removes a light from this layer.

#### 매개변수

- `light`: `LightComponent` - A {@link LightComponent}.

### clearLights()

Removes all lights from this layer.

### addCamera()

Adds a camera to this layer.

#### 매개변수

- `camera`: `CameraComponent` - A {@link CameraComponent}.

### removeCamera()

Removes a camera from this layer.

#### 매개변수

- `camera`: `CameraComponent` - A {@link CameraComponent}.

### clearCameras()

Removes all cameras from this layer.

### _calculateSortDistances()

#### 매개변수

- `drawCalls`: `MeshInstance[]` - Array of mesh instances.
- `camPos`: `Vec3` - Camera position.
- `camFwd`: `Vec3` - Camera forward vector.

### getCulledInstances()

Get access to culled mesh instances for the provided camera.

#### 매개변수

- `camera`: `Camera` - The camera.

#### 반환

`CulledInstances`: The culled mesh instances.

### sortVisible()

#### 매개변수

- `camera`: `Camera` - The camera to sort the visible mesh instances for.
- `transparent`: `boolean` - True if transparent sorting should be used.

