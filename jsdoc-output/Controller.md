# Controller

**카테고리:** Input

## 속성

### _keyboard

**타입:** `Keyboard|null`

### _mouse

**타입:** `Mouse|null`

### _gamepads

**타입:** `GamePads|null`

## 메서드

### 생성자

#### 매개변수

- `element` (선택사항): `Element` - Element to attach Controller to.
- `options` (선택사항): `object` - Optional arguments.
- `options.keyboard` (선택사항): `Keyboard` - A Keyboard object to use.
- `options.mouse` (선택사항): `Mouse` - A Mouse object to use.
- `options.gamepads` (선택사항): `GamePads` - A Gamepads object to use.

#### 예제

```javascript
const c = new pc.Controller(document);

// Register the "fire" action and assign it to both the Enter key and the space bar.
c.registerKeys("fire", [pc.KEY_ENTER, pc.KEY_SPACE]);
```

### attach()

Attach Controller to an Element. This is required before you can monitor for key/mouse inputs.

#### 매개변수

- `element`: `Element` - The element to attach mouse and keyboard event handler too.

### detach()

Detach Controller from an Element. This should be done before the Controller is destroyed.

### disableContextMenu()

Disable the context menu usually activated with the right mouse button.

### enableContextMenu()

Enable the context menu usually activated with the right mouse button. This is enabled by default.

### update()

Update the Keyboard and Mouse handlers.

#### 매개변수

- `dt`: `object` - The time since the last frame.

### appendAction()

Helper function to append an action.

#### 매개변수

- `action_name`: `string` - The name of the action.
- `action`: `object` - An action object to add.
- `action.type`: `ACTION_KEYBOARD | ACTION_MOUSE | ACTION_GAMEPAD` - The name of the action.
- `action.keys` (선택사항): `number[]` - Keyboard: A list of keycodes e.g. `[pc.KEY_A, pc.KEY_ENTER]`.
- `action.button` (선택사항): `number` - Mouse: e.g. `pc.MOUSEBUTTON_LEFT` - Gamepad: e.g. `pc.PAD_FACE_1`
- `action.pad` (선택사항): `number` - Gamepad: An index of the pad to register (use {@link PAD_1}, etc).

### registerKeys()

Create or update a action which is enabled when the supplied keys are pressed.

#### 매개변수

- `action`: `string` - The name of the action.
- `keys`: `number[]` - A list of keycodes.

### registerMouse()

Create or update an action which is enabled when the supplied mouse button is pressed.

#### 매개변수

- `action`: `string` - The name of the action.
- `button`: `number` - The mouse button.

### registerPadButton()

Create or update an action which is enabled when the gamepad button is pressed.

#### 매개변수

- `action`: `string` - The name of the action.
- `pad`: `number` - The index of the pad to register (use {@link PAD_1}, etc).
- `button`: `number` - The pad button.

### registerAxis()

Register an action against a controller axis.

#### 매개변수

- `options` (선택사항): `object` - Optional options object.
- `options.pad` (선택사항): `number` - The index of the game pad to register for (use {@link PAD_1}, etc).

### isPressed()

Returns true if the current action is enabled.

#### 매개변수

- `actionName`: `string` - The name of the action.

#### 반환

`boolean`: True if the action is enabled.

### wasPressed()

Returns true if the action was enabled this since the last update.

#### 매개변수

- `actionName`: `string` - The name of the action.

#### 반환

`boolean`: True if the action was enabled this since the last update.

