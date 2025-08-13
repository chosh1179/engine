# XrLightEstimation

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
app.xr.lightEstimation.on('available', () => {
console.log('Light estimation is available');
});
```

```javascript
app.xr.lightEstimation.on('error', (error) => {
console.error(error.message);
});
```

### start()

Start estimation of illumination data. Availability of such data will come later and an `available` event will be fired. If it failed to start estimation, an `error` event will be fired.

#### 예제

```javascript
app.xr.on('start', () => {
if (app.xr.lightEstimation.supported) {
app.xr.lightEstimation.start();
}
});
```

### end()

End estimation of illumination data.

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

## 정적 속성

### EVENT_AVAILABLE

### EVENT_ERROR

Fired when light estimation has failed to start. The handler is passed the Error object related to failure of light estimation start.

