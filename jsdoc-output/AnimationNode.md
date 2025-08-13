# AnimationNode

**카테고리:** Animation

AnimationNode represents an array of keyframes that animate the transform of a {@link GraphNode} over time. Typically, an {@link Animation} maintains a collection of AnimationNodes, one for each GraphNode in a {@link Skeleton}.

## 메서드

### 생성자

AnimationNode represents an array of keyframes that animate the transform of a {@link GraphNode} over time. Typically, an {@link Animation} maintains a collection of AnimationNodes, one for each GraphNode in a {@link Skeleton}.

### 생성자

An Animation contains the data that defines how a {@link Skeleton} animates over time. The Animation contains an array of {@link AnimationNode}s, where each AnimationNode targets a specific {@link GraphNode} referenced by a {@link Skeleton}. An Animation can be played back by an {@link AnimationComponent}.

### getNode()

Gets a {@link AnimationNode} by name.

#### 매개변수

- `name`: `string` - The name of the {@link AnimationNode}.

#### 반환

`AnimationNode`: The {@link AnimationNode} with the specified name.

### addNode()

Adds a node to the internal nodes array.

#### 매개변수

- `node`: `AnimationNode` - The node to add.

