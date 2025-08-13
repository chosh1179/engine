# TouchDevice

**카테고리:** Input

Manages touch input by handling and dispatching touch events. Extends {@link EventHandler} to fire `touchstart`, `touchend`, `touchmove`, and `touchcancel` events (see {@link TouchEvent}). Detects and processes touch interactions with the attached DOM element, allowing applications to respond to common touch gestures. The TouchDevice instance must be attached to a DOM element before it can detect touch events. Your application's TouchDevice instance is managed and accessible via {@link AppBase#touch}.

## 메서드

### 생성자

Manages touch input by handling and dispatching touch events. Extends {@link EventHandler} to fire `touchstart`, `touchend`, `touchmove`, and `touchcancel` events (see {@link TouchEvent}). Detects and processes touch interactions with the attached DOM element, allowing applications to respond to common touch gestures. The TouchDevice instance must be attached to a DOM element before it can detect touch events. Your application's TouchDevice instance is managed and accessible via {@link AppBase#touch}.

#### 매개변수

- `element`: `Element` - The element to attach listen for events on.

#### 예제

```javascript
app.touch.on('touchstart', (e) => {
console.log(`Touch started at position: ${e.x}, ${e.y}`);
});
```

```javascript
app.touch.on('touchend', (e) => {
console.log(`Touch ended at position: ${e.x}, ${e.y}`);
});
```

```javascript
app.touch.on('touchmove', (e) => {
console.log(`Touch moved to position: ${e.x}, ${e.y}`);
});
```

```javascript
app.touch.on('touchcancel', (e) => {
console.log(`Touch canceled at position: ${e.x}, ${e.y}`);
});
```

### attach()

Attach a device to an element in the DOM. If the device is already attached to an element this method will detach it first.

#### 매개변수

- `element`: `Element` - The element to attach to.

### detach()

Detach a device from the element it is attached to.

## 정적 속성

### EVENT_TOUCHSTART

Manages touch input by handling and dispatching touch events. Extends {@link EventHandler} to fire `touchstart`, `touchend`, `touchmove`, and `touchcancel` events (see {@link TouchEvent}). Detects and processes touch interactions with the attached DOM element, allowing applications to respond to common touch gestures. The TouchDevice instance must be attached to a DOM element before it can detect touch events. Your application's TouchDevice instance is managed and accessible via {@link AppBase#touch}.

### EVENT_TOUCHEND

Fired when a touch ends. The handler is passed a {@link TouchEvent}.

### EVENT_TOUCHMOVE

Fired when a touch moves. The handler is passed a {@link TouchEvent}.

### EVENT_TOUCHCANCEL

Fired when a touch is interrupted in some way. The exact reasons for canceling a touch can vary from device to device. For example, a modal alert pops up during the interaction; the touch point leaves the document area, or there are more touch points than the device supports, in which case the earliest touch point is canceled. The handler is passed a {@link TouchEvent}.

