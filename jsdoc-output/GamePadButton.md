# GamePadButton

**카테고리:** Input

Get Gamepads from API.

## 메서드

### 생성자

Get Gamepads from API.

#### 매개변수

- `pad`: `Gamepad` - The HTML5 Gamepad object.
- `ms`: `number` - Number of milliseconds to sleep for.
- `current`: `number|GamepadButton` - The original Gamepad API gamepad button.
- `previous` (선택사항): `number|GamepadButton` - The previous Gamepad API gamepad button.

#### 반환

`Gamepad[]`: Retrieved gamepads from the device.

### update()

Update the existing GamePadButton Instance.

#### 매개변수

- `button`: `GamepadButton` - The original Gamepad API gamepad button.

### 생성자

A GamePad stores information about a gamepad from the Gamepad API.

#### 매개변수

- `gamepad`: `Gamepad` - The original Gamepad API gamepad.
- `map`: `object` - The buttons and axes map.

### _compileMapping()

The identifier for the gamepad. Its structure depends on device.

### update()

Update the existing GamePad Instance.

#### 매개변수

- `gamepad`: `Gamepad` - The original Gamepad API gamepad.

### updateMap()

Update the map for this gamepad.

#### 매개변수

- `map`: `object` - The new mapping for this gamepad.
- `map.buttons`: `string[]` - Buttons mapping for this gamepad.
- `map.axes`: `string[]` - Axes mapping for this gamepad.
- `map.synthesizedButtons` (선택사항): `object` - Information about buttons to pull from axes for this gamepad. Requires definition of axis index, min value and max value.
- `map.mapping` (선택사항): `"custom"` - New mapping format. Will be forced into "custom".

#### 예제

```javascript
this.pad.updateMap({
buttons: [[
'PAD_FACE_1',
'PAD_FACE_2',
'PAD_FACE_3',
'PAD_FACE_4',
'PAD_L_SHOULDER_1',
'PAD_R_SHOULDER_1',
'PAD_L_SHOULDER_2',
'PAD_R_SHOULDER_2',
'PAD_SELECT',
'PAD_START',
'PAD_L_STICK_BUTTON',
'PAD_R_STICK_BUTTON',
'PAD_VENDOR'
],
axes: [
'PAD_L_STICK_X',
'PAD_L_STICK_Y',
'PAD_R_STICK_X',
'PAD_R_STICK_Y'
],
synthesizedButtons: {
PAD_UP: { axis: 0, min: 0, max: 1 },
PAD_DOWN: { axis: 0, min: -1, max: 0 },
PAD_LEFT: { axis: 0, min: -1, max: 0 },
PAD_RIGHT: { axis: 0, min: 0, max: 1 }
}
});
```

### resetMap()

Reset gamepad mapping to default.

### getButton()

Gets the values from analog axes present on the GamePad. Values are between -1 and 1.

#### 매개변수

- `intensity`: `number` - Intensity for the vibration in the range 0 to 1.
- `duration`: `number` - Duration for the vibration in milliseconds.
- `options` (선택사항): `object` - Options for special vibration pattern.
- `options.startDelay` (선택사항): `number` - Delay before the pattern starts, in milliseconds. Defaults to 0.
- `options.strongMagnitude` (선택사항): `number` - Intensity for strong actuators in the range 0 to 1. Defaults to intensity.
- `options.weakMagnitude` (선택사항): `number` - Intensity for weak actuators in the range 0 to 1. Defaults to intensity.
- `index`: `number` - The index to return the button for.

#### 반환

`Promise<boolean>`: Return a Promise resulting in true if the pulse was successfully completed.

### isPressed()

Returns true if the button is pressed.

#### 매개변수

- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: True if the button is pressed.

### wasPressed()

Return true if the button was pressed since the last update.

#### 매개변수

- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: Return true if the button was pressed, false if not.

### wasReleased()

Return true if the button was released since the last update.

#### 매개변수

- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: Return true if the button was released, false if not.

### isTouched()

Returns true if the button is touched.

#### 매개변수

- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: True if the button is touched.

### wasTouched()

Return true if the button was touched since the last update.

#### 매개변수

- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: Return true if the button was touched, false if not.

### getValue()

Returns the value of a button between 0 and 1, with 0 representing a button that is not pressed, and 1 representing a button that is fully pressed.

#### 매개변수

- `button`: `number` - The button to retrieve, use constants {@link PAD_FACE_1}, etc.

#### 반환

`number`: The value of the button between 0 and 1.

### getAxis()

Get the value of one of the analog axes of the pad.

#### 매개변수

- `axis`: `number` - The axis to get the value of, use constants {@link PAD_L_STICK_X}, etc.

#### 반환

`number`: The value of the axis between -1 and 1.

### 생성자

Input handler for accessing GamePad input.

#### 예제

```javascript
const onPadConnected = (pad) => {
if (!pad.mapping) {
// Map the gamepad as the system could not find the proper map.
} else {
// Make the gamepad pulse.
}
};

app.keyboard.on("gamepadconnected", onPadConnected, this);
```

```javascript
const onPadDisconnected = (pad) => {
// Pause the game.
};

app.keyboard.on("gamepaddisconnected", onPadDisconnected, this);
```

### _ongamepadconnected()

Whether gamepads are supported by this device.

#### 매개변수

- `event`: `GamepadEvent` - The event containing the connecting gamepad.

### _ongamepaddisconnected()

Callback function when a gamepad is disconnecting.

#### 매개변수

- `event`: `GamepadEvent` - The event containing the disconnecting gamepad.

### update()

Update the previous state of the gamepads. This must be called every frame for `wasPressed` and `wasTouched` to work.

### poll()

Poll for the latest data from the gamepad API.

#### 매개변수

- `pads` (선택사항): `GamePad[]` - An optional array used to receive the gamepads mapping. This

#### 반환

`GamePad[]`: An array of gamepads and mappings for the model of gamepad that is

#### 예제

```javascript
const gamepads = new pc.GamePads();
const pads = gamepads.poll();
```

### destroy()

Destroy the event listeners.

### getMap()

Retrieve the order for buttons and axes for given HTML5 Gamepad.

#### 매개변수

- `pad`: `Gamepad` - The HTML5 Gamepad object.

#### 반환

`object`: Object defining the order of buttons and axes for given HTML5 Gamepad.

### isPressed()

Returns true if the button on the pad requested is pressed.

#### 매개변수

- `orderIndex`: `number` - The order index of the pad to check, use constants {@link PAD_1}, {@link PAD_2}, etc. For gamepad index call the function from the pad.
- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: True if the button is pressed.

### wasPressed()

Returns true if the button was pressed since the last frame.

#### 매개변수

- `orderIndex`: `number` - The index of the pad to check, use constants {@link PAD_1}, {@link PAD_2}, etc. For gamepad index call the function from the pad.
- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: True if the button was pressed since the last frame.

### wasReleased()

Returns true if the button was released since the last frame.

#### 매개변수

- `orderIndex`: `number` - The index of the pad to check, use constants {@link PAD_1}, {@link PAD_2}, etc. For gamepad index call the function from the pad.
- `button`: `number` - The button to test, use constants {@link PAD_FACE_1}, etc.

#### 반환

`boolean`: True if the button was released since the last frame.

### getAxis()

Get the value of one of the analog axes of the pad.

#### 매개변수

- `orderIndex`: `number` - The index of the pad to check, use constants {@link PAD_1}, {@link PAD_2}, etc. For gamepad index call the function from the pad.
- `axis`: `number` - The axis to get the value of, use constants {@link PAD_L_STICK_X}, etc.

#### 반환

`number`: The value of the axis between -1 and 1.

### pulse()

Make the gamepad vibrate.

#### 매개변수

- `orderIndex`: `number` - The index of the pad to check, use constants {@link PAD_1}, {@link PAD_2}, etc. For gamepad index call the function from the pad.
- `intensity`: `number` - Intensity for the vibration in the range 0 to 1.
- `duration`: `number` - Duration for the vibration in milliseconds.
- `options` (선택사항): `object` - Options for special vibration pattern.
- `options.startDelay` (선택사항): `number` - Delay before the pattern starts, in milliseconds. Defaults to 0.
- `options.strongMagnitude` (선택사항): `number` - Intensity for strong actuators in the range 0 to 1. Defaults to intensity.
- `options.weakMagnitude` (선택사항): `number` - Intensity for weak actuators in the range 0 to 1. Defaults to intensity.

#### 반환

`Promise<boolean>`: Return a Promise resulting in true if the pulse was successfully completed.

### pulseAll()

Make all gamepads vibrate.

#### 매개변수

- `intensity`: `number` - Intensity for the vibration in the range 0 to 1.
- `duration`: `number` - Duration for the vibration in milliseconds.
- `options` (선택사항): `object` - Options for special vibration pattern.
- `options.startDelay` (선택사항): `number` - Delay before the pattern starts, in milliseconds. Defaults to 0.
- `options.strongMagnitude` (선택사항): `number` - Intensity for strong actuators in the range 0 to 1. Defaults to intensity.
- `options.weakMagnitude` (선택사항): `number` - Intensity for weak actuators in the range 0 to 1. Defaults to intensity.

#### 반환

`Promise<boolean[]>`: Return a Promise resulting in an array of booleans defining if the pulse was successfully completed for every gamepads.

### findById()

Find a connected {@link GamePad} from its identifier.

#### 매개변수

- `id`: `string` - The identifier to search for.

#### 반환

`GamePad|null`: The {@link GamePad} with the matching identifier or null if no gamepad is found or the gamepad is not connected.

### findByIndex()

Find a connected {@link GamePad} from its device index.

#### 매개변수

- `index`: `number` - The device index to search for.

#### 반환

`GamePad|null`: The {@link GamePad} with the matching device index or null if no gamepad is found or the gamepad is not connected.

## 정적 속성

### EVENT_GAMEPADCONNECTED

**타입:** `Function`

Get Gamepads from API.

### EVENT_GAMEPADDISCONNECTED

Fired when a gamepad is disconnected. The handler is passed the {@link GamePad} object that was disconnected.

