# XrManager

**카테고리:** XR

## 속성

### app

**타입:** `AppBase`

### domOverlay

**타입:** `boolean`

### hitTest

**타입:** `XrHitTest`

Provides the ability to perform hit tests on the representation of real world geometry of the underlying AR system.

### imageTracking

**타입:** `XrImageTracking`

Provides access to image tracking capabilities.

### planeDetection

**타입:** `XrPlaneDetection`

Provides access to plane detection capabilities.

### meshDetection

**타입:** `XrMeshDetection`

Provides access to mesh detection capabilities.

### input

**타입:** `XrInput`

Provides access to Input Sources.

### lightEstimation

**타입:** `XrLightEstimation`

Provides access to light estimation capabilities.

### views

**타입:** `XrViews`

Provides access to views and their capabilities.

### anchors

**타입:** `XrAnchors`

Provides access to Anchors.

## 메서드

### 생성자

#### 매개변수

- `err`: `Error|null` - The Error object or null if operation was successful.
- `err`: `Error|null` - The Error object or null if manual room capture was successful.
- `app`: `AppBase` - The main application.

#### 반환

`void`: */

#### 예제

```javascript
app.xr.on('available', (type, available) => {
console.log(`XR type ${type} is now ${available ? 'available' : 'unavailable'}`);
});
```

```javascript
app.xr.on(`available:${pc.XRTYPE_VR}`, (available) => {
console.log(`XR type VR is now ${available ? 'available' : 'unavailable'}`);
});
```

```javascript
app.xr.on('start', () => {
// XR session has started
});
```

```javascript
app.xr.on('end', () => {
// XR session has ended
});
```

```javascript
app.xr.on('update', (frame) => {
console.log('XR frame updated');
});
```

```javascript
app.xr.on('error', (error) => {
console.error(error.message);
});
```

### destroy()

Destroys the XrManager instance.

### start()

Attempts to start XR session for provided {@link CameraComponent} and optionally fires callback when session is created or failed to create. Integrated XR APIs need to be enabled by providing relevant options. Note that the start method needs to be called in response to user action, such as a button click. It will not work if called in response to a timer or other event.

#### 매개변수

- `camera`: `CameraComponent` - It will be used to render XR session and manipulated based
- `type`: `string` - Session type. Can be one of the following:
- `spaceType`: `string` - Reference space type. Can be one of the following:
- `options` (선택사항): `object` - Object with additional options for XR session initialization.
- `options.framebufferScaleFactor` (선택사항): `number` - Framebuffer scale factor should
- `options.optionalFeatures` (선택사항): `string[]` - Optional features for XRSession start. It is
- `options.anchors` (선택사항): `boolean` - Set to true to attempt to enable
- `options.imageTracking` (선택사항): `boolean` - Set to true to attempt to enable
- `options.planeDetection` (선택사항): `boolean` - Set to true to attempt to enable
- `options.meshDetection` (선택사항): `boolean` - Set to true to attempt to enable
- `options.callback` (선택사항): `XrErrorCallback` - Optional callback function called once session
- `options.depthSensing` (선택사항): `object` - Optional object with parameters to attempt to enable
- `options.depthSensing.usagePreference` (선택사항): `string` - Optional usage preference for depth
- `options.depthSensing.dataFormatPreference` (선택사항): `string` - Optional data format

#### 예제

```javascript
button.on('click', () => {
app.xr.start(camera, pc.XRTYPE_VR, pc.XRSPACE_LOCALFLOOR);
});
```

```javascript
button.on('click', () => {
app.xr.start(camera, pc.XRTYPE_AR, pc.XRSPACE_LOCALFLOOR, {
anchors: true,
imageTracking: true,
depthSensing: { }
});
});
```

### _onStartOptionsReady()

#### 매개변수

- `type`: `string` - Session type.
- `spaceType`: `string` - Reference space type.
- `options`: `*` - Session options.
- `callback`: `XrErrorCallback` - Error callback.

### end()

Attempts to end XR session and optionally fires callback when session is ended or failed to end.

#### 매개변수

- `callback` (선택사항): `XrErrorCallback` - Optional callback function called once session is

#### 예제

```javascript
app.keyboard.on('keydown', (evt) => {
if (evt.key === pc.KEY_ESCAPE && app.xr.active) {
app.xr.end();
}
});
```

### isAvailable()

Check if the specified type of session is available.

#### 매개변수

- `type`: `string` - Session type. Can be one of the following:

#### 반환

`boolean`: True if the specified session type is available.

#### 예제

```javascript
if (app.xr.isAvailable(pc.XRTYPE_VR)) {
// VR is available
}
```

### initiateRoomCapture()

Initiate manual room capture. If the underlying XR system supports manual capture of the room, it will start the capturing process, which can affect plane and mesh detection, and improve hit-test quality against real-world geometry.

#### 매개변수

- `callback`: `XrRoomCaptureCallback` - Callback that will be fired once capture is complete

#### 예제

```javascript
this.app.xr.initiateRoomCapture((err) => {
if (err) {
// capture failed
return;
}
// capture was successful
});
```

### updateTargetFrameRate()

Update target frame rate of an XR session to one of supported value provided by supportedFrameRates list.

#### 매개변수

- `frameRate`: `number` - Target frame rate. It should be any value from the list
- `callback` (선택사항): `Function` - Callback that will be called when frameRate has been

### _sessionSupportCheck()

#### 매개변수

- `type`: `string` - Session type.

### _onSessionStart()

#### 매개변수

- `session`: `XRSession` - XR session.
- `spaceType`: `string` - Space type to request for the session.
- `callback`: `Function` - Callback to call when session is started.

### _setClipPlanes()

#### 매개변수

- `near`: `number` - Near plane distance.
- `far`: `number` - Far plane distance.

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

#### 반환

`boolean`: True if update was successful, false otherwise.

## 정적 속성

### EVENT_AVAILABLE

### EVENT_START

Fired when XR session is started.

### EVENT_END

Fired when XR session is ended.

### EVENT_UPDATE

Fired when XR session is updated, providing relevant XRFrame object. The handler is passed [XRFrame](https://developer.mozilla.org/en-US/docs/Web/API/XRFrame) object that can be used for interfacing directly with WebXR APIs.

### EVENT_ERROR

Fired when XR session is failed to start or failed to check for session type support. The handler is passed the [Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) object related to failure of session start or check of session type support.

