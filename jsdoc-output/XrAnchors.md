# XrAnchors

**카테고리:** XR

## 속성

### manager

**타입:** `XrManager`

## 메서드

### 생성자

#### 매개변수

- `err`: `Error|null` - The Error object if failed to create an anchor or null.
- `anchor`: `XrAnchor|null` - The anchor that is tracked against real world geometry.
- `manager`: `XrManager` - WebXR Manager.

#### 반환

`void`: */

#### 예제

```javascript
app.xr.anchors.on('available', () => {
console.log('Anchors are available');
});
```

```javascript
app.xr.anchors.on('unavailable', () => {
console.log('Anchors are unavailable');
});
```

```javascript
app.xr.anchors.on('error', (err) => {
console.error(err.message);
});
```

```javascript
app.xr.anchors.on('add', (anchor) => {
console.log('Anchor added');
});
```

```javascript
app.xr.anchors.on('destroy', (anchor) => {
console.log('Anchor destroyed');
});
```

### _createAnchor()

#### 매개변수

- `xrAnchor`: `XRAnchor` - XRAnchor that has been added.
- `uuid` (선택사항): `string|null` - UUID string associated with persistent anchor.

#### 반환

`XrAnchor`: new instance of XrAnchor.

### _onAnchorDestroy()

#### 매개변수

- `xrAnchor`: `XRAnchor` - XRAnchor that has been destroyed.
- `anchor`: `XrAnchor` - Anchor that has been destroyed.

### create()

Create an anchor using position and rotation, or from hit test result.

#### 매개변수

- `position`: `Vec3|XRHitTestResult` - Position for an anchor or a hit test result.
- `rotation` (선택사항): `Quat|XrAnchorCreateCallback` - Rotation for an anchor or a callback if
- `callback` (선택사항): `XrAnchorCreateCallback` - Callback to fire when anchor was created or

#### 예제

```javascript
// create an anchor using a position and rotation
app.xr.anchors.create(position, rotation, (err, anchor) => {
if (!err) {
// new anchor has been created
}
});
```

```javascript
// create an anchor from a hit test result
hitTestSource.on('result', (position, rotation, inputSource, hitTestResult) => {
app.xr.anchors.create(hitTestResult, (err, anchor) => {
if (!err) {
// new anchor has been created
}
});
});
```

### restore()

Restore anchor using persistent UUID.

#### 매개변수

- `uuid`: `string` - UUID string associated with persistent anchor.
- `callback` (선택사항): `XrAnchorCreateCallback` - Callback to fire when anchor was created or

#### 예제

```javascript
// restore an anchor using uuid string
app.xr.anchors.restore(uuid, (err, anchor) => {
if (!err) {
// new anchor has been created
}
});
```

```javascript
// restore all available persistent anchors
const uuids = app.xr.anchors.uuids;
for(let i = 0; i < uuids.length; i++) {
app.xr.anchors.restore(uuids[i]);
}
```

### forget()

Forget an anchor by removing its UUID from underlying systems.

#### 매개변수

- `uuid`: `string` - UUID string associated with persistent anchor.
- `callback` (선택사항): `XrAnchorForgetCallback` - Callback to fire when anchor persistent data

#### 예제

```javascript
// forget all available anchors
const uuids = app.xr.anchors.uuids;
for (let i = 0; i < uuids.length; i++) {
app.xr.anchors.forget(uuids[i]);
}
```

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

## 정적 속성

### EVENT_AVAILABLE

### EVENT_UNAVAILABLE

Fired when anchors become unavailable.

### EVENT_ERROR

Fired when an anchor failed to be created. The handler is passed an Error object.

### EVENT_ADD

Fired when a new {@link XrAnchor} is added. The handler is passed the {@link XrAnchor} that was added.

### EVENT_DESTROY

Fired when an {@link XrAnchor} is destroyed. The handler is passed the {@link XrAnchor} that was destroyed.

