# Batch

**카테고리:** Graphics

## 속성

### origMeshInstances

**타입:** `MeshInstance[]`

### dynamic

**타입:** `MeshInstance`

A single combined mesh instance, the result of batching.

### batchGroupId

**타입:** `number`

Link this batch to a specific batch group. This is done automatically with default batches.

## 메서드

### 생성자

#### 매개변수

- `meshInstances`: `MeshInstance[]` - The mesh instances to be batched.
- `dynamic`: `boolean` - Whether this batch is dynamic (supports transforming mesh
- `batchGroupId`: `number` - Link this batch to a specific batch group. This is done

### destroy()

Removes the batch from the layers and destroys it.

#### 매개변수

- `scene`: `Scene` - The scene.
- `layers`: `number[]` - The layers to remove the batch from.

