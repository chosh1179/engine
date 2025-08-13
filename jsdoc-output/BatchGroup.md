# BatchGroup

**카테고리:** Graphics

Holds mesh batching settings and a unique id. Created via {@link BatchManager#addGroup}.

## 속성

### id

**타입:** `number`

Holds mesh batching settings and a unique id. Created via {@link BatchManager#addGroup}.

### name

**타입:** `string`

Name of the group.

### dynamic

**타입:** `boolean`

Whether objects within this batch group should support transforming at runtime.

### maxAabbSize

**타입:** `number`

Maximum size of any dimension of a bounding box around batched objects. {@link BatchManager#prepare} will split objects into local groups based on this size.

### layers

**타입:** `number[]`

Layer ID array. Default is [{@link LAYERID_WORLD}]. The whole batch group will belong to these layers. Layers of source models will be ignored.

## 메서드

### 생성자

Holds mesh batching settings and a unique id. Created via {@link BatchManager#addGroup}.

#### 매개변수

- `id`: `number` - Unique id. Can be assigned to model, render and element components.
- `name`: `string` - The name of the group.
- `dynamic`: `boolean` - Whether objects within this batch group should support
- `maxAabbSize`: `number` - Maximum size of any dimension of a bounding box around batched
- `layers` (선택사항): `number[]` - Layer ID array. Default is [{@link LAYERID_WORLD}]. The whole

