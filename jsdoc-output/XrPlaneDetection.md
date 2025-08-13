# XrPlaneDetection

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
app.xr.planeDetection.on('available', () => {
console.log('Plane detection is available');
});
```

```javascript
app.xr.planeDetection.on('unavailable', () => {
console.log('Plane detection is unavailable');
});
```

```javascript
app.xr.planeDetection.on('add', (plane) => {
// new plane is added
});
```

```javascript
app.xr.planeDetection.on('remove', (plane) => {
// new plane is removed
});
```

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

## 정적 속성

### EVENT_AVAILABLE

### EVENT_UNAVAILABLE

Fired when plane detection becomes unavailable.

### EVENT_ADD

Fired when new {@link XrPlane} is added to the list. The handler is passed the {@link XrPlane} instance that has been added.

### EVENT_REMOVE

Fired when a {@link XrPlane} is removed from the list. The handler is passed the {@link XrPlane} instance that has been removed.

