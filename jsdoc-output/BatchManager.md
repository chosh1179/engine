# BatchManager

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device used by the batch manager.
- `root`: `Entity` - The entity under which batched models are added.
- `scene`: `Scene` - The scene that the batch manager affects.

### addGroup()

Adds new global batch group.

#### 매개변수

- `name`: `string` - Custom name.
- `dynamic`: `boolean` - Is this batch group dynamic? Will these objects move/rotate/scale
- `maxAabbSize`: `number` - Maximum size of any dimension of a bounding box around batched
- `id` (선택사항): `number` - Optional custom unique id for the group (will be generated
- `layers` (선택사항): `number[]` - Optional layer ID array. Default is [{@link LAYERID_WORLD}].

#### 반환

`BatchGroup`: Group object.

### removeGroup()

Remove global batch group by id. Note, this traverses the entire scene graph and clears the batch group id from all components.

#### 매개변수

- `id`: `number` - Batch Group ID.

### markGroupDirty()

Mark a specific batch group as dirty. Dirty groups are re-batched before the next frame is rendered. Note, re-batching a group is a potentially expensive operation.

#### 매개변수

- `id`: `number` - Batch Group ID to mark as dirty.

### getGroupByName()

Retrieves a {@link BatchGroup} object with a corresponding name, if it exists, or null otherwise.

#### 매개변수

- `name`: `string` - Name.

#### 반환

`BatchGroup|null`: The batch group matching the name or null if not found.

### getBatches()

Return a list of all {@link Batch} objects that belong to the Batch Group supplied.

#### 매개변수

- `batchGroupId`: `number` - The id of the batch group.

#### 반환

`Batch[]`: A list of batches that are used to render the batch group.

### generate()

Destroys all batches and creates new based on scene models. Hides original models. Called by engine automatically on app start, and if batchGroupIds on models are changed.

#### 매개변수

- `groupIds` (선택사항): `number[]` - Optional array of batch group IDs to update. Otherwise all

### prepare()

Takes a list of mesh instances to be batched and sorts them into lists one for each draw call. The input list will be split, if: - Mesh instances use different materials. - Mesh instances have different parameters (e.g. lightmaps or static lights). - Mesh instances have different shader defines (shadow receiving, being aligned to screen space, etc). - Too many vertices for a single batch (65535 is maximum). - Too many instances for a single batch (hardware-dependent, expect 128 on low-end and 1024 on high-end). - Bounding box of a batch is larger than maxAabbSize in any dimension.

#### 매개변수

- `meshInstances`: `MeshInstance[]` - Input list of mesh instances
- `dynamic`: `boolean` - Are we preparing for a dynamic batch? Instance count will matter
- `maxAabbSize`: `number` - Maximum size of any dimension of a bounding box around batched
- `translucent`: `boolean` - Are we batching UI elements or sprites

#### 반환

`MeshInstance[][]`: An array of arrays of mesh instances, each valid to pass to

### create()

Takes a mesh instance list that has been prepared by {@link BatchManager#prepare}, and returns a {@link Batch} object. This method assumes that all mesh instances provided can be rendered in a single draw call.

#### 매개변수

- `meshInstances`: `MeshInstance[]` - Input list of mesh instances.
- `dynamic`: `boolean` - Is it a static or dynamic batch? Will objects be transformed
- `batchGroupId` (선택사항): `number` - Link this batch to a specific batch group. This is done

#### 반환

`Batch`: The resulting batch object.

### updateAll()

Updates bounding boxes for all dynamic batches. Called automatically.

### clone()

Clones a batch. This method doesn't rebuild batch geometry, but only creates a new model and batch objects, linked to different source mesh instances.

#### 매개변수

- `batch`: `Batch` - A batch object.
- `clonedMeshInstances`: `MeshInstance[]` - New mesh instances.

#### 반환

`Batch`: New batch object.

### destroyBatch()

Removes the batch model from all layers and destroys it.

#### 매개변수

- `batch`: `Batch` - A batch object.

