# CurveSet

**카테고리:** Math

A curve set is a collection of curves.

## 메서드

### 생성자

A curve set is a collection of curves.

#### 매개변수

- `args`: `...*` - Variable arguments with several possible formats:

#### 예제

```javascript
// Create from an array of arrays of keys
const curveSet = new pc.CurveSet([
[
0, 0,        // At 0 time, value of 0
0.33, 2,     // At 0.33 time, value of 2
0.66, 2.6,   // At 0.66 time, value of 2.6
1, 3         // At 1 time, value of 3
],
[
0, 34,
0.33, 35,
0.66, 36,
1, 37
]
]);
```

### get()

Gets the number of curves in the curve set.

#### 매개변수

- `index`: `number` - The index of the curve to return.

#### 반환

`Curve`: The curve at the specified index.

### value()

Returns the interpolated value of all curves in the curve set at the specified time.

#### 매개변수

- `time`: `number` - The time at which to calculate the value.
- `result` (선택사항): `number[]` - The interpolated curve values at the specified time. If this

#### 반환

`number[]`: The interpolated curve values at the specified time.

### clone()

Returns a clone of the specified curve set object.

#### 반환

`this`: A clone of the specified curve set.

### quantize()

Sample the curveset at regular intervals over the range [0..1].

#### 매개변수

- `precision`: `number` - The number of samples to return.

#### 반환

`Float32Array`: The set of quantized values.

### quantizeClamped()

Sample the curveset at regular intervals over the range [0..1] and clamp the result to min and max.

#### 매개변수

- `precision`: `number` - The number of samples to return.
- `min`: `number` - The minimum output value.
- `max`: `number` - The maximum output value.

#### 반환

`Float32Array`: The set of quantized values.

