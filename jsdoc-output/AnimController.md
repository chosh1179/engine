# AnimController

## 속성

### _activate

**타입:** `Object<string, AnimState>`

### _transitions

**타입:** `AnimTransition[]`

## 메서드

### 생성자

#### 매개변수

- `animEvaluator`: `AnimEvaluator` - The animation evaluator used to blend all current
- `states`: `object[]` - The list of states used to form the controller state graph.
- `transitions`: `object[]` - The list of transitions used to form the controller state
- `activate`: `boolean` - Determines whether the anim controller should automatically play
- `eventHandler`: `EventHandler` - The event handler which should be notified with anim
- `findParameter`: `Function` - Retrieves a parameter which is used to control the
- `consumeTrigger`: `Function` - Used to set triggers back to their default state after

### _findState()

#### 매개변수

- `stateName`: `string` - The name of the state to find.

#### 반환

`AnimState`: The state with the given name.

### _findTransitionsFromState()

Return all the transitions that have the given stateName as their source state.

#### 매개변수

- `stateName`: `string` - The name of the state to find transitions from.

#### 반환

`AnimTransition[]`: The transitions that have the given stateName as their source

### _findTransitionsBetweenStates()

Return all the transitions that contain the given source and destination states.

#### 매개변수

- `sourceStateName`: `string` - The name of the source state to find transitions from.
- `destinationStateName`: `string` - The name of the destination state to find transitions

#### 반환

`AnimTransition[]`: The transitions that have the given source and destination states.

