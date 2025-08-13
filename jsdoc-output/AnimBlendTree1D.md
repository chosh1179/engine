# AnimBlendTree1D

**카테고리:** Animation

## 메서드

### 생성자

#### 매개변수

- `state`: `AnimState` - The AnimState that this AnimBlendTree belongs to.
- `parent`: `AnimBlendTree|null` - The parent of the AnimBlendTree. If not null, the
- `name`: `string` - The name of the BlendTree. Used when assigning an {@link AnimTrack}
- `point`: `number|Vec2` - The coordinate/vector that's used to determine the weight of
- `parameters`: `string[]` - The anim component parameters which are used to calculate the
- `children`: `object[]` - The child nodes that this blend tree should create. Can either
- `syncAnimations`: `boolean` - If true, the speed of each blended animation will be
- `createTree`: `Function` - Used to create child blend trees of varying types.
- `findParameter`: `Function` - Used at runtime to get the current parameter values.

