# ElementInputEvent

**카테고리:** User

## 메서드

### 생성자

#### 매개변수

- `event`: `MouseEvent|TouchEvent` - MouseEvent or TouchEvent that was originally raised.
- `element`: `ElementComponent` - The ElementComponent that this event was originally
- `camera`: `CameraComponent` - The CameraComponent that this event was originally raised

### stopPropagation()

MouseEvent or TouchEvent that was originally raised.

### 생성자

Represents a Mouse event fired on a {@link ElementComponent}.

#### 매개변수

- `event`: `MouseEvent` - The MouseEvent that
- `element`: `ElementComponent` - The
- `camera`: `CameraComponent` - The
- `x`: `number` - The x coordinate.
- `y`: `number` - The y coordinate.
- `lastX`: `number` - The last x coordinate.
- `lastY`: `number` - The last y coordinate.

### 생성자

Whether the ctrl key was pressed.

#### 매개변수

- `event`: `TouchEvent` - The TouchEvent that was originally raised.
- `element`: `ElementComponent` - The
- `camera`: `CameraComponent` - The
- `x`: `number` - The x coordinate of the touch that triggered the event.
- `y`: `number` - The y coordinate of the touch that triggered the event.
- `touch`: `Touch` - The touch object that triggered the event.

### 생성자

The Touch objects representing all current points of contact with the surface, regardless of target or changed status.

#### 매개변수

- `event`: `XRInputSourceEvent` - The XRInputSourceEvent that was originally raised.
- `element`: `ElementComponent` - The
- `camera`: `CameraComponent` - The
- `inputSource`: `XrInputSource` - The XR input source

### 생성자

The XR input source that this event was originally raised from.

#### 매개변수

- `domElement`: `Element` - The DOM element.
- `options` (선택사항): `object` - Optional arguments.
- `options.useMouse` (선택사항): `boolean` - Whether to allow mouse input. Defaults to true.
- `options.useTouch` (선택사항): `boolean` - Whether to allow touch input. Defaults to true.
- `options.useXr` (선택사항): `boolean` - Whether to allow XR input sources. Defaults to true.

### attach()

Attach mouse and touch events to a DOM element.

#### 매개변수

- `domElement`: `Element` - The DOM element.

### detach()

Remove mouse and touch events from the DOM element that it is attached to.

### addElement()

Add a {@link ElementComponent} to the internal list of ElementComponents that are being checked for input.

#### 매개변수

- `element`: `ElementComponent` - The

### removeElement()

Remove a {@link ElementComponent} from the internal list of ElementComponents that are being checked for input.

#### 매개변수

- `element`: `ElementComponent` - The

