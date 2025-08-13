# AnimTransition

**카테고리:** Animation

AnimTransitions represent connections in the controllers state graph between AnimStates. During each frame, the controller tests to see if any of the AnimTransitions have the current AnimState as their source (from) state. If so and the AnimTransitions parameter based conditions are met, the controller will transition to the destination state.

## 메서드

### 생성자

AnimTransitions represent connections in the controllers state graph between AnimStates. During each frame, the controller tests to see if any of the AnimTransitions have the current AnimState as their source (from) state. If so and the AnimTransitions parameter based conditions are met, the controller will transition to the destination state.

#### 매개변수

- `options`: `object` - Options.
- `options.from`: `string` - The state that this transition will exit from.
- `options.to`: `string` - The state that this transition will transition to.
- `options.time` (선택사항): `number` - The duration of the transition in seconds. Defaults to 0.
- `options.priority` (선택사항): `number` - Used to sort all matching transitions in ascending
- `options.conditions` (선택사항): `object[]` - A list of conditions which must pass for this
- `options.exitTime` (선택사항): `number` - If provided, this transition will only be active for
- `options.transitionOffset` (선택사항): `number` - If provided, the destination state will begin
- `options.interruptionSource` (선택사항): `string` - Defines whether another transition can

