# XrMesh

**카테고리:** XR

## 속성

### _meshDetection

**타입:** `XrMeshDetection`

### _xrMesh

**타입:** `XRMesh`

## 메서드

### 생성자

#### 매개변수

- `meshDetection`: `XrMeshDetection` - Mesh Detection
- `xrMesh`: `XRMesh` - XRMesh that is instantiated by WebXR system.

#### 예제

```javascript
mesh.once('remove', () => {
// mesh is no longer available
});
```

```javascript
mesh.on('change', () => {
// mesh attributes have been changed
});
```

### destroy()

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

### getPosition()

Get the world space position of a mesh.

#### 반환

`Vec3`: The world space position of a mesh.

### getRotation()

Get the world space rotation of a mesh.

#### 반환

`Quat`: The world space rotation of a mesh.

## 정적 속성

### EVENT_REMOVE

### EVENT_CHANGE

Fired when {@link XrMesh} attributes such as vertices, indices and/or label have been changed. Position and rotation can change at any time without triggering a `change` event.

