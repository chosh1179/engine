# AnimNode

**카테고리:** Animation

## 메서드

### 생성자

#### 매개변수

- `state`: `AnimState` - The AnimState that this BlendTree belongs to.
- `parent`: `AnimBlendTree|null` - The parent of the AnimNode. If not null, the AnimNode
- `name`: `string` - The name of the AnimNode. Used when assigning an {@link AnimTrack} to
- `point`: `number[]|number` - The coordinate/vector thats used to determine the weight of
- `speed` (선택사항): `number` - The speed that its {@link AnimTrack} should play at. Defaults to 1.

