# EventHandle

## 속성

### handler

**타입:** `EventHandler`

### name

**타입:** `string`

### callback

**타입:** `HandleEventCallback`

### scope

**타입:** `object`

### _once

**타입:** `boolean`

## 메서드

### 생성자

#### 매개변수

- `handler`: `EventHandler` - source object of the event.
- `name`: `string` - Name of the event.
- `callback`: `HandleEventCallback` - Function that is called when event is fired.
- `scope`: `object` - Object that is used as `this` when event is fired.
- `once` (선택사항): `boolean` - If this is a single event and will be removed after event is fired.

#### 예제

```javascript
const evt = obj.on('test', (a, b) => {
console.log(a + b);
});
obj.fire('test');

evt.off(); // easy way to remove this event
obj.fire('test'); // this will not trigger an event
```

```javascript
// store an array of event handles
let events = [];

events.push(objA.on('testA', () => {}));
events.push(objB.on('testB', () => {}));

// when needed, remove all events
events.forEach((evt) => {
evt.off();
});
events = [];
```

### off()

Remove this event from its handler.

