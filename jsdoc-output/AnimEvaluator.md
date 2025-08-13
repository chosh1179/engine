# AnimEvaluator

## 메서드

### 생성자

#### 매개변수

- `binder`: `AnimBinder` - Interface that resolves curve paths to instances of

### addClip()

The list of animation clips.

#### 매개변수

- `clip`: `AnimClip` - The clip to add to the evaluator.

### removeClip()

Remove a clip from the evaluator.

#### 매개변수

- `index`: `number` - Index of the clip to remove.

### removeClips()

Remove all clips from the evaluator.

### findClip()

Returns the first clip which matches the given name, or null if no such clip was found.

#### 매개변수

- `name`: `string` - Name of the clip to find.

#### 반환

`AnimClip|null`: - The clip with the given name or null if no such clip was found.

### update()

Evaluator frame update function. All the attached {@link AnimClip}s are evaluated, blended and the results set on the {@link AnimTarget}.

#### 매개변수

- `deltaTime`: `number` - The amount of time that has passed since the last update, in
- `outputAnimation` (선택사항): `boolean` - Whether the evaluator should output the results of the

