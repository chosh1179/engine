# CurveEvaluator

## 속성

### _curve

## 메서드

### 생성자

#### 매개변수

- `curve`: `Curve` - The curve to evaluate.
- `time`: `number` - The initial time to evaluate the curve at. Defaults to 0.

### evaluate()

Evaluate the curve at the given time. Specify forceReset if the underlying curve keys have changed since the last evaluation.

#### 매개변수

- `time`: `number` - Time to evaluate the curve at.
- `forceReset` (선택사항): `boolean` - Force reset of the curve.

#### 반환

`number`: The evaluated value.

### _reset()

Calculate weights for the curve interval at the given time.

#### 매개변수

- `time`: `number` - Time to evaluate the curve at.

### _calcTangents()

Calculate tangents for the hermite curve.

#### 매개변수

- `keys`: `number[][]` - The keys of the curve.
- `index`: `number` - The key index of the key to calculate the tangents for.

### _evaluateHermite()

Evaluate the hermite curve at the given time.

#### 매개변수

- `p0`: `number` - The first key.
- `p1`: `number` - The second key.
- `m0`: `number` - The first tangent.
- `m1`: `number` - The second tangent.
- `t`: `number` - Time to evaluate the curve at.

#### 반환

`number`: The value of the hermite curve at the given time.

