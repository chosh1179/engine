# Mouse

**카테고리:** Input

## 메서드

### 생성자

#### 매개변수

- `element` (선택사항): `Element` - The Element that the mouse events are attached to.

#### 반환

`void`: */

#### 예제

```javascript
app.mouse.on('mousemove', (e) => {
console.log(`Current mouse position is: ${e.x}, ${e.y}`);
});
```

```javascript
app.mouse.on('mousedown', (e) => {
console.log(`The ${e.button} button was pressed at position: ${e.x}, ${e.y}`);
});
```

```javascript
app.mouse.on('mouseup', (e) => {
console.log(`The ${e.button} button was released at position: ${e.x}, ${e.y}`);
});
```

```javascript
app.mouse.on('mousewheel', (e) => {
console.log(`The mouse wheel was moved by ${e.wheelDelta}`);
});
```

### attach()

Check if the mouse pointer has been locked, using {@link Mouse#enablePointerLock}.

#### 매개변수

- `element`: `Element` - The DOM element to attach the mouse to.

#### 반환

`boolean`: True if locked.

### detach()

Remove mouse events from the element that it is attached to.

### disableContextMenu()

Disable the context menu usually activated with right-click.

### enableContextMenu()

Enable the context menu usually activated with right-click. This option is active by default.

### enablePointerLock()

Request that the browser hides the mouse cursor and locks the mouse to the element. Allowing raw access to mouse movement input without risking the mouse exiting the element. Notes: - In some browsers this will only work when the browser is running in fullscreen mode. See {@link https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API Fullscreen API} for more details. - Enabling pointer lock can only be initiated by a user action e.g. in the event handler for a mouse or keyboard input.

#### 매개변수

- `success` (선택사항): `LockMouseCallback` - Function called if the request for mouse lock is
- `error` (선택사항): `LockMouseCallback` - Function called if the request for mouse lock is

### disablePointerLock()

Return control of the mouse cursor to the user.

#### 매개변수

- `success` (선택사항): `LockMouseCallback` - Function called when the mouse lock is disabled.

### update()

Update method, should be called once per frame.

### isPressed()

Returns true if the mouse button is currently pressed.

#### 매개변수

- `button`: `number` - The mouse button to test. Can be:

#### 반환

`boolean`: True if the mouse button is current pressed.

### wasPressed()

Returns true if the mouse button was pressed this frame (since the last call to update).

#### 매개변수

- `button`: `number` - The mouse button to test. Can be:

#### 반환

`boolean`: True if the mouse button was pressed since the last update.

### wasReleased()

Returns true if the mouse button was released this frame (since the last call to update).

#### 매개변수

- `button`: `number` - The mouse button to test. Can be:

#### 반환

`boolean`: True if the mouse button was released since the last update.

## 정적 속성

### EVENT_MOUSEMOVE

### EVENT_MOUSEDOWN

Fired when a mouse button is pressed. The handler is passed a {@link MouseEvent}.

### EVENT_MOUSEUP

Fired when a mouse button is released. The handler is passed a {@link MouseEvent}.

### EVENT_MOUSEWHEEL

Fired when a mouse wheel is moved. The handler is passed a {@link MouseEvent}.

