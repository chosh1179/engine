# Curve

**카테고리:** Math

A curve is a collection of keys (time/value pairs). The shape of the curve is defined by its type that specifies an interpolation scheme for the keys.

## 메서드

### 생성자

A curve is a collection of keys (time/value pairs). The shape of the curve is defined by its type that specifies an interpolation scheme for the keys.

#### 매개변수

- `data` (선택사항): `number[]` - An array of keys (pairs of numbers with the time first and value

#### 예제

```javascript
const curve = new pc.Curve([
0, 0,        // At 0 time, value of 0
0.33, 2,     // At 0.33 time, value of 2
0.66, 2.6,   // At 0.66 time, value of 2.6
1, 3         // At 1 time, value of 3
]);
```

### add()

Gets the number of keys in the curve.

#### 매개변수

- `time`: `number` - Time to add new key.
- `value`: `number` - Value of new key.

#### 반환

`number[]`: The newly created `[time, value]` pair.

### get()

Gets the `[time, value]` pair at the specified index.

#### 매개변수

- `index`: `number` - The index of key to return.

#### 반환

`number[]`: The `[time, value]` pair at the specified index.

### sort()

Sorts keys by time.

### value()

Returns the interpolated value of the curve at specified time.

#### 매개변수

- `time`: `number` - The time at which to calculate the value.

#### 반환

`number`: The interpolated value.

### clone()

Returns a clone of the specified curve object.

#### 반환

`this`: A clone of the specified curve.

### quantize()

Sample the curve at regular intervals over the range [0..1].

#### 매개변수

- `precision`: `number` - The number of samples to return.

#### 반환

`Float32Array`: The set of quantized values.

### quantizeClamped()

Sample the curve at regular intervals over the range [0..1] and clamp the resulting samples to [min..max].

#### 매개변수

- `precision`: `number` - The number of samples to return.
- `min`: `number` - The minimum output value.
- `max`: `number` - The maximum output value.

#### 반환

`Float32Array`: The set of quantized values.

