# AnimTarget

Stores the information required by {@link AnimEvaluator} for updating a target value.

## 메서드

### 생성자

Stores the information required by {@link AnimEvaluator} for updating a target value.

#### 매개변수

- `func`: `(value: number[]) => void` - This function will be called when a new animation value is output
- `type`: `'vector'|'quaternion'` - The type of animation data this target expects.
- `components`: `number` - The number of components on this target (this should ideally
- `targetPath`: `string` - The path to the target value.

