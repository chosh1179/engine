# ElementComponent

**카테고리:** User

## 메서드

### 생성자

#### 매개변수

- `system`: `ElementComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

#### 예제

```javascript
entity.element.on('mousedown', (event) => {
console.log(`Mouse down event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('mouseup', (event) => {
console.log(`Mouse up event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('mouseenter', (event) => {
console.log(`Mouse enter event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('mouseleave', (event) => {
console.log(`Mouse leave event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('mousemove', (event) => {
console.log(`Mouse move event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('mousewheel', (event) => {
console.log(`Mouse wheel event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('click', (event) => {
console.log(`Click event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('touchstart', (event) => {
console.log(`Touch start event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('touchend', (event) => {
console.log(`Touch end event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('touchmove', (event) => {
console.log(`Touch move event on entity ${entity.name}`);
});
```

```javascript
entity.element.on('touchcancel', (event) => {
console.log(`Touch cancel event on entity ${entity.name}`);
});
```

### _setValue()

The Entity with a {@link ScreenComponent} that this component belongs to. This is automatically set when the component is a child of a ScreenComponent.

#### 예제

```javascript
this.entity.element.anchor = new pc.Vec4(Math.random() * 0.1, 0, 1, 0);
```

```javascript
this.entity.element.anchor = [Math.random() * 0.1, 0, 1, 0];
```

```javascript
this.entity.element.pivot = [Math.random() * 0.1, Math.random() * 0.1];
```

```javascript
this.entity.element.pivot = new pc.Vec2(Math.random() * 0.1, Math.random() * 0.1);
```

### _setPosition()

Patched method for setting the position.

#### 매개변수

- `x`: `number|Vec3` - The x coordinate or Vec3
- `y` (선택사항): `number` - The y coordinate
- `z` (선택사항): `number` - The z coordinate

### _setLocalPosition()

Patched method for setting the local position.

#### 매개변수

- `x`: `number|Vec3` - The x coordinate or Vec3
- `y` (선택사항): `number` - The y coordinate
- `z` (선택사항): `number` - The z coordinate

### _calculateSize()

Recalculates these properties: - `_localAnchor` - `width` - `height` - Local position is updated if anchors are split Assumes these properties are up to date: - `_margin`

#### 매개변수

- `propagateCalculatedWidth`: `boolean` - If true, call `_setWidth` instead
- `propagateCalculatedHeight`: `boolean` - If true, call `_setHeight` instead

### _setWidth()

Internal set width without updating margin.

#### 매개변수

- `w`: `number` - The new width.

### _setHeight()

Internal set height without updating margin.

#### 매개변수

- `h`: `number` - The new height.

### _setCalculatedWidth()

This method sets the calculated width value and optionally updates the margins.

#### 매개변수

- `value`: `number` - The new calculated width.
- `updateMargins`: `boolean` - Update margins or not.

### _setCalculatedHeight()

This method sets the calculated height value and optionally updates the margins.

#### 매개변수

- `value`: `number` - The new calculated height.
- `updateMargins`: `boolean` - Update margins or not.

## 정적 속성

### EVENT_MOUSEDOWN

### EVENT_MOUSEUP

Fired when the mouse is released while the cursor is on the component. Only fired when useInput is true. The handler is passed an {@link ElementMouseEvent}.

### EVENT_MOUSEENTER

Fired when the mouse cursor enters the component. Only fired when useInput is true. The handler is passed an {@link ElementMouseEvent}.

### EVENT_MOUSELEAVE

Fired when the mouse cursor leaves the component. Only fired when useInput is true. The handler is passed an {@link ElementMouseEvent}.

### EVENT_MOUSEMOVE

Fired when the mouse cursor is moved on the component. Only fired when useInput is true. The handler is passed an {@link ElementMouseEvent}.

### EVENT_MOUSEWHEEL

Fired when the mouse wheel is scrolled on the component. Only fired when useInput is true. The handler is passed an {@link ElementMouseEvent}.

### EVENT_CLICK

Fired when the mouse is pressed and released on the component or when a touch starts and ends on the component. Only fired when useInput is true. The handler is passed an {@link ElementMouseEvent} or {@link ElementTouchEvent}.

### EVENT_TOUCHSTART

Fired when a touch starts on the component. Only fired when useInput is true. The handler is passed an {@link ElementTouchEvent}.

### EVENT_TOUCHEND

Fired when a touch ends on the component. Only fired when useInput is true. The handler is passed an {@link ElementTouchEvent}.

### EVENT_TOUCHMOVE

Fired when a touch moves after it started touching the component. Only fired when useInput is true. The handler is passed an {@link ElementTouchEvent}.

### EVENT_TOUCHCANCEL

Fired when a touch is canceled on the component. Only fired when useInput is true. The handler is passed an {@link ElementTouchEvent}.

