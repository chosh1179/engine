# Touch

**카테고리:** Input

## 속성

### id

**타입:** `number`

### x

**타입:** `number`

The x coordinate relative to the element that the TouchDevice is attached to.

### y

**타입:** `number`

The y coordinate relative to the element that the TouchDevice is attached to.

### target

**타입:** `Element`

The target DOM element of the touch event.

### touch

**타입:** `globalThis.Touch`

The original browser Touch object.

### element

**타입:** `Element`

Create a new Touch object from the browser Touch.

### event

**타입:** `globalThis.TouchEvent`

The original browser TouchEvent.

## 메서드

### 생성자

#### 매개변수

- `touch`: `globalThis.Touch` - The browser Touch object.
- `touch`: `globalThis.Touch` - The browser Touch object.

#### 반환

`object`: The coordinates of the touch relative to the touch.target DOM element. In the

### 생성자

The TouchEvent object is passed into all event handlers registered on the {@link TouchDevice}. The events are: - {@link TouchDevice.EVENT_TOUCHSTART} - {@link TouchDevice.EVENT_TOUCHEND} - {@link TouchDevice.EVENT_TOUCHMOVE} - {@link TouchDevice.EVENT_TOUCHCANCEL}

#### 매개변수

- `device`: `TouchDevice` - The source device of the touch events.
- `event`: `globalThis.TouchEvent` - The original browser TouchEvent.

### getTouchById()

Get an event from one of the touch lists by the id. It is useful to access touches by their id so that you can be sure you are referencing the same touch.

#### 매개변수

- `id`: `number` - The identifier of the touch.
- `list`: `Touch[]` - An array of touches to search.

#### 반환

`Touch|null`: The {@link Touch} object or null.

