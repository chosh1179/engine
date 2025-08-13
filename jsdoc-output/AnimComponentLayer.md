# AnimComponentLayer

**카테고리:** Animation

## 속성

### _name

**타입:** `string`

### _controller

**타입:** `AnimController`

### _component

**타입:** `AnimComponent`

### _weight

**타입:** `number`

### _blendType

**타입:** `string`

## 메서드

### 생성자

#### 매개변수

- `name`: `string` - The name of the layer.
- `controller`: `AnimController` - The controller to manage this layers animations.
- `component`: `AnimComponent` - The component that this layer is a member of.
- `weight` (선택사항): `number` - The weight of this layer. Defaults to 1.
- `blendType` (선택사항): `string` - The blend type of this layer. Defaults to {@link ANIM_LAYER_OVERWRITE}.

### play()

Returns the name of the layer.

#### 매개변수

- `name` (선택사항): `string` - If provided, will begin playing from the start of the state with

#### 예제

```javascript
entity.anim.baseLayer.mask = {
// include the spine of the current model and all of its children
"path/to/spine": {
children: true
},
// include the hip of the current model but not all of its children
"path/to/hip": true
};
```

### pause()

Pause the animation in the current state.

### reset()

Reset the animation component to its initial state, including all parameters. The system will be paused.

### rebind()

Rebind any animations in the layer to the currently present components and model of the anim components entity.

### blendToWeight()

Blend from the current weight value to the provided weight value over a given amount of time.

#### 매개변수

- `weight`: `number` - The new weight value to blend to.
- `time`: `number` - The duration of the blend in seconds.

### assignAnimation()

Assigns an animation track to a state or blend tree node in the current graph. If a state for the given nodePath doesn't exist, it will be created. If all states nodes are linked and the {@link AnimComponent#activate} value was set to true then the component will begin playing.

#### 매개변수

- `nodePath`: `string` - Either the state name or the path to a blend tree node that this
- `animTrack`: `AnimTrack` - The animation track that will be assigned to this state and
- `speed` (선택사항): `number` - Update the speed of the state you are assigning an animation to.
- `loop` (선택사항): `boolean` - Update the loop property of the state you are assigning an

### removeNodeAnimations()

Removes animations from a node in the loaded state graph.

#### 매개변수

- `nodeName`: `string` - The name of the node that should have its animation tracks removed.

### getAnimationAsset()

Returns an object holding the animation asset id that is associated with the given state.

#### 매개변수

- `stateName`: `string` - The name of the state to get the asset for.

### transition()

Transition to any state in the current layers graph. Transitions can be instant or take an optional blend time.

#### 매개변수

- `to`: `string` - The state that this transition will transition to.
- `time` (선택사항): `number` - The duration of the transition in seconds. Defaults to 0.
- `transitionOffset` (선택사항): `number` - If provided, the destination state will begin playing

