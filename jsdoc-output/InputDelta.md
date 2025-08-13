# InputDelta

**카테고리:** Input

Represents an input delta.

## 속성

### _value

**타입:** `number[]`

Represents an input delta.

## 메서드

### 생성자

Represents an input delta.

#### 매개변수

- `arg`: `number | number[]` - The size of the delta or an array of initial values.

### add()

Adds another InputDelta instance to this one.

#### 매개변수

- `other`: `InputDelta` - The other InputDelta instance to add.

#### 반환

`InputDelta`: Self for chaining.

### append()

Appends offsets to the current delta values.

#### 매개변수

- `offsets`: `number[]` - The offsets.

#### 반환

`InputDelta`: Self for chaining.

### copy()

Copies the values from another InputDelta instance to this one.

#### 매개변수

- `other`: `InputDelta` - The other InputDelta instance to copy from.

#### 반환

`InputDelta`: Self for chaining.

### length()

The magnitude of the delta, calculated as the square root of the sum of squares of the values.

#### 반환

`number`: - The magnitude of the delta.

### read()

Returns the current value of the delta and resets it to zero.

#### 반환

`number[]`: - The current value of the delta.

### 생성자

Represents an input frame, which contains a map of input deltas.

#### 매개변수

- `data`: `T` - The input frame data, where each key corresponds to an input delta.

### read()

Returns the current frame state and resets the deltas to zero.

### on()

The base class for all input devices.

#### 매개변수

- `event`: `string` - The event name to listen for.
- `callback`: `HandleEventCallback` - The callback function to execute when the event is

### off()

Removes an event listener for the specified event.

#### 매개변수

- `event`: `string` - The event name to stop listening for.
- `callback`: `HandleEventCallback` - The callback function to remove.

### fire()

Fires an event with the given name and arguments.

#### 매개변수

- `event`: `string` - The event name to fire.
- `args`: `...any` - The arguments to pass to the event listeners.

### attach()

#### 매개변수

- `element`: `HTMLElement` - The element.

### update()

The base class for all input consumers, which are used to process input frames.

#### 매개변수

- `frame`: `InputFrame` - The input frame.
- `dt`: `number` - The delta time.

#### 반환

`any`: - The controller pose.

### attach()

The base class for all input controllers.

#### 매개변수

- `pose`: `Pose` - The initial pose of the controller.
- `smooth` (선택사항): `boolean` - Whether to smooth the transition.

### update()

#### 매개변수

- `frame`: `InputFrame` - The input frame.
- `dt`: `number` - The delta time.

#### 반환

`Pose`: - The controller pose.

