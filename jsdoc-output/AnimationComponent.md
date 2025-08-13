# AnimationComponent

**카테고리:** Animation

## 메서드

### play()

#### 매개변수

- `name`: `string` - The name of the animation asset to begin playing.
- `blendTime` (선택사항): `number` - The time in seconds to blend from the current

### getAnimation()

Return an animation.

#### 매개변수

- `name`: `string` - The name of the animation asset.

#### 반환

`Animation`: An Animation.

### setModel()

Set the model driven by this animation component.

#### 매개변수

- `model`: `Model` - The model to set.

### loadAnimationAssets()

#### 매개변수

- `ids`: `number[]` - Array of animation asset ids.

### onAssetChanged()

Handle asset change events.

#### 매개변수

- `asset`: `Asset` - The asset that changed.
- `attribute`: `string` - The name of the asset attribute that changed. Can be 'data',
- `newValue`: `*` - The new value of the specified asset property.
- `oldValue`: `*` - The old value of the specified asset property.

### onAssetRemoved()

#### 매개변수

- `asset`: `Asset` - The asset that was removed.

### update()

Update the state of the component.

#### 매개변수

- `dt`: `number` - The time delta.

