# XrPlane

**카테고리:** XR

## 속성

### _id

**타입:** `number`

### _planeDetection

**타입:** `XrPlaneDetection`

### _xrPlane

**타입:** `XRPlane`

### _lastChangedTime

**타입:** `number`

### _orientation

**타입:** `"horizontal"|"vertical"|null`

## 메서드

### 생성자

#### 매개변수

- `planeDetection`: `XrPlaneDetection` - Plane detection system.
- `xrPlane`: `*` - XRPlane that is instantiated by WebXR system.

#### 예제

```javascript
plane.once('remove', () => {
// plane is not available anymore
});
```

```javascript
plane.on('change', () -> {
// plane has been changed
});
```

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

### getPosition()

Get the world space position of a plane.

#### 반환

`Vec3`: The world space position of a plane.

### getRotation()

Get the world space rotation of a plane.

#### 반환

`Quat`: The world space rotation of a plane.

## 정적 속성

### EVENT_REMOVE

### EVENT_CHANGE

Fired when {@link XrPlane} attributes such as: orientation and/or points have been changed. Position and rotation can change at any time without triggering a `change` event.

