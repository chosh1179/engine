# InstancingData

## 속성

### shader

**타입:** `Set<Mesh>`

### hashes

**타입:** `BindGroup|null`

A bind group storing mesh textures / samplers for the shader. but not the uniform buffer.

### node

**타입:** `boolean`

Returns the mesh bind group for the shader.

## 메서드

### 생성자

#### 매개변수

- `numObjects`: `number` - The number of objects instanced.

### get()

Internal data structure used to store data used by indirect rendering.

#### 매개변수

- `camera`: `CameraComponent|null` - The camera component to retrieve the slot for, or null

#### 반환

`number|undefined`: - The slot in the indirect buffer, or undefined.

### getBindGroup()

Internal helper class for storing the shader and related mesh bind group in the shader cache.

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.

#### 반환

`BindGroup`: - The mesh bind group.

### getUniformBuffer()

Returns the uniform buffer for the shader.

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.

#### 반환

`UniformBuffer`: - The uniform buffer.

### 생성자

#### 매개변수

- `meshInstance`: `MeshInstance` - The mesh instance.
- `cameraPosition`: `Vec3` - The position of the camera.
- `cameraForward`: `Vec3` - The forward vector of the camera.
- `mesh`: `Mesh` - The graphics mesh to instance.
- `material`: `Material` - The material to use for this mesh instance.
- `node` (선택사항): `GraphNode` - The graph node defining the transform for this instance. This

#### 반환

`void`: */

#### 예제

```javascript
// Create a mesh instance pointing to a 1x1x1 'cube' mesh
const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, new pc.BoxGeometry());
const material = new pc.StandardMaterial();

const meshInstance = new pc.MeshInstance(mesh, material);

const entity = new pc.Entity();
entity.addComponent('render', {
meshInstances: [meshInstance]
});

// Add the entity to the scene hierarchy
this.app.scene.root.addChild(entity);
```

### clearShaders()

Sets the draw bucket for mesh instances. The draw bucket, an integer from 0 to 255 (default 127), serves as the primary sort key for mesh rendering. Meshes are sorted by draw bucket, then by sort mode. This setting is only effective when mesh instances are added to a {@link Layer} with its {@link Layer#opaqueSortMode} or {@link Layer#transparentSortMode} (depending on the material) set to {@link SORTMODE_BACK2FRONT}, {@link SORTMODE_FRONT2BACK}, or {@link SORTMODE_MATERIALMESH}. Note: When {@link SORTMODE_BACK2FRONT} is used, a descending sort order is used; otherwise, an ascending sort order is used.

### getShaderInstance()

Returns the shader instance for the specified shader pass and light hash that is compatible with this mesh instance.

#### 매개변수

- `shaderPass`: `number` - The shader pass index.
- `lightHash`: `number` - The hash value of the lights that are affecting this mesh instance.
- `scene`: `Scene` - The scene.
- `cameraShaderParams`: `CameraShaderParams` - The camera shader parameters.
- `viewUniformFormat` (선택사항): `UniformBufferFormat` - The format of the view uniform buffer.
- `viewBindGroupFormat` (선택사항): `BindGroupFormat` - The format of the view bind group.
- `sortedLights` (선택사항): `any` - Array of arrays of lights.

#### 반환

`ShaderInstance`: - the shader instance.

### _updateShaderDefs()

Sets the material used by this mesh instance.

#### 매개변수

- `shaderDefs`: `number` - The shader definitions to set.

### _isVisible()

Sets the callback to calculate sort distance. In some circumstances mesh instances are sorted by a distance calculation to determine their rendering order. Set this callback to override the default distance calculation, which gives the dot product of the camera forward vector and the vector between the camera position and the center of the mesh instance's axis-aligned bounding box. This option can be particularly useful for rendering transparent meshes in a better order than the default.

#### 매개변수

- `meshInstances`: `MeshInstance[]` - The mesh instances to set the render style for.
- `renderStyle`: `number` - The render style to set.
- `camera`: `Camera` - The camera to test visibility against.

#### 반환

`boolean`: - True if the mesh instance is visible by the camera, false otherwise.

### setInstancing()

Sets up {@link MeshInstance} to be rendered using Hardware Instancing. Note that {@link instancingCount} is automatically set to the number of vertices of the vertex buffer when it is provided.

#### 매개변수

- `vertexBuffer`: `VertexBuffer|null` - Vertex buffer to hold per-instance vertex data
- `cull`: `boolean` - Whether to perform frustum culling on this instance. If true, the whole

### setIndirect()

Sets the {@link MeshInstance} to be rendered using indirect rendering, where the GPU, typically using a Compute shader, stores draw call parameters in a buffer. Note that this is only supported on WebGPU, and ignored on other platforms.

#### 매개변수

- `camera`: `CameraComponent|null` - Camera component to set indirect data for, or
- `slot`: `number` - Slot in the buffer to set the draw call parameters. Allocate a slot

### getIndirectMetaData()

Retrieves the mesh metadata needed for indirect rendering.

#### 반환

`Int32Array`: - A typed array with 4 elements representing the mesh metadata, which

### getParameter()

Retrieves the specified shader parameter from a mesh instance.

#### 매개변수

- `name`: `string` - The name of the parameter to query.

#### 반환

`object`: The named parameter.

### setParameter()

Sets a shader parameter on a mesh instance. Note that this parameter will take precedence over parameter of the same name if set on Material this mesh instance uses for rendering.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `data`: `number|number[]|Texture|Float32Array` - The value for the specified parameter.
- `passFlags` (선택사항): `number` - Mask describing which passes the material should be included

### setRealtimeLightmap()

A wrapper over settings parameter specifically for realtime baked lightmaps. This handles reference counting of lightmaps and releases them when no longer referenced.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `texture`: `Texture|null` - The lightmap texture to set.

### deleteParameter()

Deletes a shader parameter on a mesh instance.

#### 매개변수

- `name`: `string` - The name of the parameter to delete.

### setParameters()

Used to apply parameters from this mesh instance into scope of uniforms, called internally by forward-renderer.

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `passFlag`: `number` - The pass flag for the current render pass.

### setLightmapped()

#### 매개변수

- `value`: `boolean` - True to enable lightmapped rendering, false to disable.

### setCustomAabb()

#### 매개변수

- `aabb`: `BoundingBox|null` - The custom axis-aligned bounding box or null to reset to

