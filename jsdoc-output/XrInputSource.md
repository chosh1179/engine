# XrInputSource

**카테고리:** XR

## 속성

### _id

**타입:** `number`

### _manager

**타입:** `XrManager`

### _xrInputSource

**타입:** `XRInputSource`

## 메서드

### 생성자

#### 매개변수

- `manager`: `XrManager` - WebXR Manager.
- `xrInputSource`: `XRInputSource` - A WebXR input source.

#### 예제

```javascript
inputSource.once('remove', () => {
// input source is not available anymore
});
```

```javascript
const ray = new pc.Ray();
inputSource.on('select', (evt) => {
ray.set(inputSource.getOrigin(), inputSource.getDirection());
if (obj.intersectsRay(ray)) {
// selected an object with input source
}
});
```

```javascript
inputSource.on('selectstart', (evt) => {
console.log('Select started');
});
```

```javascript
inputSource.on('selectend', (evt) => {
console.log('Select ended');
});
```

```javascript
inputSource.on('squeeze', (evt) => {
console.log('Squeeze');
});
```

```javascript
inputSource.on('squeezestart', (evt) => {
if (obj.containsPoint(inputSource.getPosition())) {
// grabbed an object
}
});
```

```javascript
inputSource.on('squeezeend', (evt) => {
console.log('Squeeze ended');
});
```

```javascript
inputSource.on('hittest:add', (hitTestSource) => {
// new hit test source is added
});
```

```javascript
inputSource.on('remove', (hitTestSource) => {
// hit test source is removed
});
```

```javascript
inputSource.on('hittest:result', (hitTestSource, position, rotation, hitTestResult) => {
target.setPosition(position);
target.setRotation(rotation);
});
```

### update()

Unique number associated with instance of input source. Same physical devices when reconnected will not share this ID.

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

### getPosition()

Get the world space position of input source if it is handheld ({@link XrInputSource#grip} is true). Otherwise it will return null.

#### 반환

`Vec3|null`: The world space position of handheld input source.

### getLocalPosition()

Get the local space position of input source if it is handheld ({@link XrInputSource#grip} is true). Local space is relative to parent of the XR camera. Otherwise it will return null.

#### 반환

`Vec3|null`: The world space position of handheld input source.

### getRotation()

Get the world space rotation of input source if it is handheld ({@link XrInputSource#grip} is true). Otherwise it will return null.

#### 반환

`Quat|null`: The world space rotation of handheld input source.

### getLocalRotation()

Get the local space rotation of input source if it is handheld ({@link XrInputSource#grip} is true). Local space is relative to parent of the XR camera. Otherwise it will return null.

#### 반환

`Quat|null`: The world space rotation of handheld input source.

### getLinearVelocity()

Get the linear velocity (units per second) of the input source if it is handheld ({@link XrInputSource#grip} is true). Otherwise it will return null.

#### 반환

`Vec3|null`: The world space linear velocity of the handheld input source.

### getOrigin()

Get the world space origin of input source ray.

#### 반환

`Vec3`: The world space origin of input source ray.

### getDirection()

Get the world space direction of input source ray.

#### 반환

`Vec3`: The world space direction of input source ray.

### hitTestStart()

Attempts to start hit test source based on this input source.

#### 매개변수

- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.entityTypes` (선택사항): `string[]` - Optional list of underlying entity types against
- `options.offsetRay` (선택사항): `Ray` - Optional ray by which hit test ray can be offset.
- `options.callback` (선택사항): `XrHitTestStartCallback` - Optional callback function called once

#### 예제

```javascript
app.xr.input.on('add', (inputSource) => {
inputSource.hitTestStart({
callback: (err, hitTestSource) => {
if (err) return;
hitTestSource.on('result', (position, rotation, inputSource, hitTestResult) => {
// position and rotation of hit test result
// that will be created from touch on mobile devices
});
}
});
});
```

### onHitTestSourceAdd()

#### 매개변수

- `hitTestSource`: `XrHitTestSource` - Hit test source to be added.

### onHitTestSourceRemove()

#### 매개변수

- `hitTestSource`: `XrHitTestSource` - Hit test source to be removed.

## 정적 속성

### EVENT_REMOVE

### EVENT_SELECT

Fired when input source has triggered primary action. This could be pressing a trigger button, or touching a screen. The handler is passed an [XRInputSourceEvent](https://developer.mozilla.org/en-US/docs/Web/API/XRInputSourceEvent) object from the WebXR API.

### EVENT_SELECTSTART

Fired when input source has started to trigger primary action. The handler is passed an [XRInputSourceEvent](https://developer.mozilla.org/en-US/docs/Web/API/XRInputSourceEvent) object from the WebXR API.

### EVENT_SELECTEND

Fired when input source has ended triggering primary action. The handler is passed an [XRInputSourceEvent](https://developer.mozilla.org/en-US/docs/Web/API/XRInputSourceEvent) object from the WebXR API.

### EVENT_SQUEEZE

Fired when input source has triggered squeeze action. This is associated with "grabbing" action on the controllers. The handler is passed an [XRInputSourceEvent](https://developer.mozilla.org/en-US/docs/Web/API/XRInputSourceEvent) object from the WebXR API.

### EVENT_SQUEEZESTART

Fired when input source has started to trigger squeeze action. The handler is passed an [XRInputSourceEvent](https://developer.mozilla.org/en-US/docs/Web/API/XRInputSourceEvent) object from the WebXR API.

### EVENT_SQUEEZEEND

Fired when input source has ended triggering squeeze action. The handler is passed an [XRInputSourceEvent](https://developer.mozilla.org/en-US/docs/Web/API/XRInputSourceEvent) object from the WebXR API.

### EVENT_HITTESTADD

Fired when new {@link XrHitTestSource} is added to the input source. The handler is passed the {@link XrHitTestSource} object that has been added.

### EVENT_HITTESTREMOVE

Fired when {@link XrHitTestSource} is removed to the the input source. The handler is passed the {@link XrHitTestSource} object that has been removed.

### EVENT_HITTESTRESULT

Fired when hit test source receives new results. It provides transform information that tries to match real world picked geometry. The handler is passed the {@link XrHitTestSource} object that produced the hit result, the {@link Vec3} position, the {@link Quat} rotation and the [XRHitTestResult](https://developer.mozilla.org/en-US/docs/Web/API/XRHitTestResult) object that is created by the WebXR API.

