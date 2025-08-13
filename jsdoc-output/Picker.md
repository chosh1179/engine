# Picker

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application managing this picker instance.
- `width`: `number` - The width of the pick buffer in pixels.
- `height`: `number` - The height of the pick buffer in pixels.

### getSelection()

Return the list of mesh instances selected by the specified rectangle in the previously prepared pick buffer. The rectangle using top-left coordinate system. Note: This function is not supported on WebGPU. Use {@link Picker#getSelectionAsync} instead. Note: This function is blocks the main thread while reading pixels from GPU memory. It's recommended to use {@link Picker#getSelectionAsync} instead.

#### 매개변수

- `x`: `number` - The left edge of the rectangle.
- `y`: `number` - The top edge of the rectangle.
- `width` (선택사항): `number` - The width of the rectangle. Defaults to 1.
- `height` (선택사항): `number` - The height of the rectangle. Defaults to 1.

#### 반환

`MeshInstance[]`: An array of mesh instances that are in the selection.

#### 예제

```javascript
// Get the selection at the point (10,20)
const selection = picker.getSelection(10, 20);
```

```javascript
// Get all models in rectangle with corners at (10,20) and (20,40)
const selection = picker.getSelection(10, 20, 10, 20);
```

### getSelectionAsync()

Return the list of mesh instances selected by the specified rectangle in the previously prepared pick buffer. The rectangle uses top-left coordinate system. This method is asynchronous and does not block the execution.

#### 매개변수

- `x`: `number` - The left edge of the rectangle.
- `y`: `number` - The top edge of the rectangle.
- `width` (선택사항): `number` - The width of the rectangle. Defaults to 1.
- `height` (선택사항): `number` - The height of the rectangle. Defaults to 1.

#### 반환

`Promise<MeshInstance[]>`: - Promise that resolves with an array of mesh instances

#### 예제

```javascript
// Get the mesh instances at the rectangle with start at (10,20) and size of (5,5)
picker.getSelectionAsync(10, 20, 5, 5).then((meshInstances) => {
console.log(meshInstances);
});
```

### prepare()

Primes the pick buffer with a rendering of the specified models from the point of view of the supplied camera. Once the pick buffer has been prepared, {@link Picker#getSelection} can be called multiple times on the same picker object. Therefore, if the models or camera do not change in any way, {@link Picker#prepare} does not need to be called again.

#### 매개변수

- `camera`: `CameraComponent` - The camera component used to render the scene.
- `scene`: `Scene` - The scene containing the pickable mesh instances.
- `layers` (선택사항): `Layer[]` - Layers from which objects will be picked. If not supplied, all

### resize()

Sets the resolution of the pick buffer. The pick buffer resolution does not need to match the resolution of the corresponding frame buffer use for general rendering of the 3D scene. However, the lower the resolution of the pick buffer, the less accurate the selection results returned by {@link Picker#getSelection}. On the other hand, smaller pick buffers will yield greater performance, so there is a trade off.

#### 매개변수

- `width`: `number` - The width of the pick buffer in pixels.
- `height`: `number` - The height of the pick buffer in pixels.

