# AnimBinder

## 메서드

### resolve()

#### 매개변수

- `entityPath`: `string|string[]` - The entity location in the scene defined as an array or
- `component`: `string` - The component of the entity the property is located under.
- `propertyPath`: `string|string[]` - The property location in the entity defined as an array
- `path`: `string` - The animation curve path to resolve.

#### 반환

`string`: The locator encoded as a string.

#### 예제

```javascript
// returns 'spotLight/light/color.r'
encode(['spotLight'], 'light', ['color', 'r']);
```

### unresolve()

Called when the {@link AnimEvaluator} no longer has a curve driving the given key.

#### 매개변수

- `path`: `string` - The animation curve path which is no longer driven.

### update()

Called by {@link AnimEvaluator} once a frame after animation updates are done.

#### 매개변수

- `deltaTime`: `number` - Amount of time that passed in the current update.

