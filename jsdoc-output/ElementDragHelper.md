# ElementDragHelper

**카테고리:** User

## 메서드

### 생성자

#### 매개변수

- `element`: `ElementComponent` - The Element that should become draggable.
- `axis` (선택사항): `string` - Optional axis to constrain to, either 'x', 'y' or null.

#### 예제

```javascript
elementDragHelper.on('drag:start', () => {
console.log('Drag started');
});
```

```javascript
elementDragHelper.on('drag:end', () => {
console.log('Drag ended');
});
```

```javascript
elementDragHelper.on('drag:move', (position) => {
console.log(`Dragged element position is ${position}`);
});
```

### _toggleLifecycleListeners()

#### 매개변수

- `onOrOff`: `'on'|'off'` - Either 'on' or 'off'.

### _toggleDragListeners()

#### 매개변수

- `onOrOff`: `'on'|'off'` - Either 'on' or 'off'.

### _screenToLocal()

This method calculates the `Vec3` intersection point of plane/ray intersection based on the mouse/touch input event. If there is no intersection, it returns `null`.

#### 매개변수

- `event`: `ElementTouchEvent|ElementMouseEvent|ElementSelectEvent` - The event.

#### 반환

`Vec3|null`: The `Vec3` intersection point of plane/ray intersection, if there

### _onMove()

This method is linked to `_element` events: `mousemove` and `touchmove`

#### 매개변수

- `event`: `ElementTouchEvent` - The event.

## 정적 속성

### EVENT_DRAGSTART

### EVENT_DRAGEND

Fired when the current new drag operation ends.

### EVENT_DRAGMOVE

Fired whenever the position of the dragged element changes. The handler is passed the current {@link Vec3} position of the dragged element.

