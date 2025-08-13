# InterpolatedKey

## 메서드

### 생성자

#### 매개변수

- `graph`: `GraphNode` - The root {@link GraphNode} of the skeleton.

### addTime()

#### 매개변수

- `delta`: `number` - The time in seconds to progress the skeleton's animation.

### blend()

Blends two skeletons together.

#### 매개변수

- `skel1`: `Skeleton` - Skeleton holding the first pose to be blended.
- `skel2`: `Skeleton` - Skeleton holding the second pose to be blended.
- `alpha`: `number` - The value controlling the interpolation in relation to the two input

### setGraph()

Links a skeleton to a node hierarchy. The nodes animated skeleton are then subsequently used to drive the local transformation matrices of the node hierarchy.

#### 매개변수

- `graph`: `GraphNode` - The root node of the graph that the skeleton is to drive.

### updateGraph()

Synchronizes the currently linked node hierarchy with the current state of the skeleton. Internally, this function converts the interpolated keyframe at each node in the skeleton into the local transformation matrix at each corresponding node in the linked node hierarchy.

