# ButtonComponent

**카테고리:** User

## 메서드

### 생성자

#### 매개변수

- `system`: `ButtonComponentSystem` - The ComponentSystem that created this component.
- `entity`: `Entity` - The entity that this component is attached to.

#### 예제

```javascript
entity.button.on('mousedown', (event) => {
console.log(`Mouse down on entity ${entity.name}`);
});
```

```javascript
entity.button.on('mouseup', (event) => {
console.log(`Mouse up on entity ${entity.name}`);
});
```

```javascript
entity.button.on('mouseenter', (event) => {
console.log(`Mouse entered entity ${entity.name}`);
});
```

```javascript
entity.button.on('mouseleave', (event) => {
console.log(`Mouse left entity ${entity.name}`);
});
```

```javascript
entity.button.on('click', (event) => {
console.log(`Clicked entity ${entity.name}`);
});
```

```javascript
entity.button.on('touchstart', (event) => {
console.log(`Touch started on entity ${entity.name}`);
});
```

```javascript
entity.button.on('touchend', (event) => {
console.log(`Touch ended on entity ${entity.name}`);
});
```

```javascript
entity.button.on('touchcancel', (event) => {
console.log(`Touch canceled on entity ${entity.name}`);
});
```

```javascript
entity.button.on('touchleave', (event) => {
console.log(`Touch left entity ${entity.name}`);
});
```

```javascript
entity.button.on('selectstart', (event) => {
console.log(`Select started on entity ${entity.name}`);
});
```

```javascript
entity.button.on('selectend', (event) => {
console.log(`Select ended on entity ${entity.name}`);
});
```

```javascript
entity.button.on('selectenter', (event) => {
console.log(`Select entered entity ${entity.name}`);
});
```

```javascript
entity.button.on('selectleave', (event) => {
console.log(`Select left entity ${entity.name}`);
});
```

```javascript
entity.button.on('hoverstart', () => {
console.log(`Entity ${entity.name} hovered`);
});
```

```javascript
entity.button.on('hoverend', () => {
console.log(`Entity ${entity.name} unhovered`);
});
```

```javascript
entity.button.on('pressedstart', () => {
console.log(`Entity ${entity.name} pressed`);
});
```

```javascript
entity.button.on('pressedend', () => {
console.log(`Entity ${entity.name} unpressed`);
});
```

### _setValue()

## 정적 속성

### EVENT_MOUSEDOWN

### EVENT_MOUSEUP

Fired when the mouse is released while the cursor is on the component. The handler is passed a {@link ElementMouseEvent}.

### EVENT_MOUSEENTER

Fired when the mouse cursor enters the component. The handler is passed a {@link ElementMouseEvent}.

### EVENT_MOUSELEAVE

Fired when the mouse cursor leaves the component. The handler is passed a {@link ElementMouseEvent}.

### EVENT_CLICK

Fired when the mouse is pressed and released on the component or when a touch starts and ends on the component. The handler is passed a {@link ElementMouseEvent} or {@link ElementTouchEvent}.

### EVENT_TOUCHSTART

Fired when a touch starts on the component. The handler is passed a {@link ElementTouchEvent}.

### EVENT_TOUCHEND

Fired when a touch ends on the component. The handler is passed a {@link ElementTouchEvent}.

### EVENT_TOUCHCANCEL

Fired when a touch is canceled on the component. The handler is passed a {@link ElementTouchEvent}.

### EVENT_TOUCHLEAVE

Fired when a touch leaves the component. The handler is passed a {@link ElementTouchEvent}.

### EVENT_SELECTSTART

Fired when a xr select starts on the component. The handler is passed a {@link ElementSelectEvent}.

### EVENT_SELECTEND

Fired when a xr select ends on the component. The handler is passed a {@link ElementSelectEvent}.

### EVENT_SELECTENTER

Fired when a xr select now hovering over the component. The handler is passed a {@link ElementSelectEvent}.

### EVENT_SELECTLEAVE

Fired when a xr select not hovering over the component. The handler is passed a {@link ElementSelectEvent}.

### EVENT_HOVERSTART

Fired when the button changes state to be hovered.

### EVENT_HOVEREND

Fired when the button changes state to be not hovered.

### EVENT_PRESSEDSTART

Fired when the button changes state to be pressed.

### EVENT_PRESSEDEND

Fired when the button changes state to be not pressed.

