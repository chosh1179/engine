# Keyboard

**카테고리:** Input

Convert a browser keyboard event to a PlayCanvas keyboard event.

## 메서드

### 생성자

Convert a browser keyboard event to a PlayCanvas keyboard event.

#### 매개변수

- `event`: `globalThis.KeyboardEvent` - A browser keyboard event.
- `s`: `string|number` - Either a character code or the key character.
- `element` (선택사항): `Element|Window` - Element to attach Keyboard to. Note that elements like
- `options` (선택사항): `object` - Optional options object.
- `options.preventDefault` (선택사항): `boolean` - Call preventDefault() in key event handlers.
- `options.stopPropagation` (선택사항): `boolean` - Call stopPropagation() in key event handlers.

#### 반환

`KeyboardEvent`: A PlayCanvas keyboard event.

#### 예제

```javascript
const onKeyDown = (e) => {
if (e.key === pc.KEY_SPACE) {
// space key pressed
}
e.event.preventDefault(); // Use original browser event to prevent browser action.
};

app.keyboard.on('keydown', onKeyDown, this);
```

```javascript
const onKeyUp = (e) => {
if (e.key === pc.KEY_SPACE) {
// space key released
}
e.event.preventDefault(); // Use original browser event to prevent browser action.
};

app.keyboard.on('keyup', onKeyUp, this);
```

```javascript
// attach keyboard listeners to the window
const keyboard = new pc.Keyboard(window);
```

### attach()

Attach the keyboard event handlers to an Element.

#### 매개변수

- `element`: `Element|Window` - The element to listen for keyboard events on.

### detach()

Detach the keyboard event handlers from the element it is attached to.

### toKeyIdentifier()

Convert a key code into a key identifier.

#### 매개변수

- `keyCode`: `number` - The key code.

#### 반환

`string`: The key identifier.

### _handleKeyDown()

Process the browser keydown event.

#### 매개변수

- `event`: `globalThis.KeyboardEvent` - The browser keyboard event.

### _handleKeyUp()

Process the browser keyup event.

#### 매개변수

- `event`: `globalThis.KeyboardEvent` - The browser keyboard event.

### _handleKeyPress()

Process the browser keypress event.

#### 매개변수

- `event`: `globalThis.KeyboardEvent` - The browser keyboard event.

### _handleVisibilityChange()

Handle the browser visibilitychange event.

### _handleWindowBlur()

Handle the browser blur event.

### update()

Called once per frame to update internal state.

### isPressed()

Return true if the key is currently down.

#### 매개변수

- `key`: `number` - The keyCode of the key to test. See the KEY_* constants.

#### 반환

`boolean`: True if the key was pressed, false if not.

### wasPressed()

Returns true if the key was pressed since the last update.

#### 매개변수

- `key`: `number` - The keyCode of the key to test. See the KEY_* constants.

#### 반환

`boolean`: True if the key was pressed.

### wasReleased()

Returns true if the key was released since the last update.

#### 매개변수

- `key`: `number` - The keyCode of the key to test. See the KEY_* constants.

#### 반환

`boolean`: True if the key was pressed.

## 정적 속성

### EVENT_KEYDOWN

Convert a browser keyboard event to a PlayCanvas keyboard event.

### EVENT_KEYUP

Fired when a key is released. The handler is passed a {@link KeyboardEvent}.

