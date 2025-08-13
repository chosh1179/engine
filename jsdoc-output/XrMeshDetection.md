# XrMeshDetection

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
app.xr.meshDetection.on('available', () => {
console.log('Mesh detection is available');
});
```

```javascript
app.xr.meshDetection.on('unavailable', () => {
console.log('Mesh detection is unavailable');
});
```

```javascript
app.xr.meshDetection.on('add', (mesh) => {
// a new XrMesh has been added
});
```

```javascript
app.xr.meshDetection.on('remove', (mesh) => {
// XrMesh has been removed
});
```

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

### _removeMesh()

#### 매개변수

- `mesh`: `XrMesh` - XrMesh to remove.

## 정적 속성

### EVENT_AVAILABLE

### EVENT_UNAVAILABLE

Fired when mesh detection becomes unavailable.

### EVENT_ADD

Fired when new {@link XrMesh} is added to the list. The handler is passed the {@link XrMesh} instance that has been added.

### EVENT_REMOVE

Fired when a {@link XrMesh} is removed from the list. The handler is passed the {@link XrMesh} instance that has been removed.

