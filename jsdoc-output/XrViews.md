# XrViews

**카테고리:** XR

## 속성

### _manager

**타입:** `XrManager`

## 메서드

### 생성자

#### 매개변수

- `manager`: `XrManager` - WebXR Manager.

#### 예제

```javascript
xr.views.on('add', (view) => {
console.log('View added');
});
```

```javascript
xr.views.on('remove', (view) => {
console.log('View removed');
});
```

### update()

An array of {@link XrView}s of this session. Views are not available straight away on session start, and can be added/removed mid-session. So use of `add`/`remove` events is required for accessing views.

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.
- `xrView`: `XRView` - XRView from WebXR API.

### get()

Get an {@link XrView} by its associated eye constant.

#### 매개변수

- `eye`: `string` - An XREYE_* view is associated with. Can be 'none' for monoscope views.

#### 반환

`XrView|null`: View or null if view of such eye is not available.

### _onSessionStart()

### _onSessionEnd()

## 정적 속성

### EVENT_ADD

### EVENT_REMOVE

Fired when a view has been removed. They can be added/removed mid session by the underlying system. The handler is passed the {@link XrView} that has been removed.

