# Gizmo

**카테고리:** Gizmo

## 속성

### _app

**타입:** `number`

### _device

**타입:** `GraphicsDevice`

Internal reference to the graphics device of the app.

### _camera

**타입:** `EventHandle[]`

Internal list of app event handles for the gizmo.

### _layer

**타입:** `Layer`

Internal reference to layer to render the gizmo..

### root

**타입:** `GraphNode[]`

The graph nodes attached to the gizmo.

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The app.
- `layerName` (선택사항): `string` - The layer name. Defaults to 'Gizmo'.
- `layerIndex` (선택사항): `number` - The layer index. Defaults to the end of the layer list.
- `camera`: `CameraComponent` - The camera component.
- `layer`: `Layer` - The render layer. This can be provided by the user or will be created

#### 반환

`Layer`: The new layer.

#### 예제

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('pointer:down', (x, y, meshInstance) => {
console.log(`Pointer was down on ${meshInstance.node.name} at ${x}, ${y}`);
});
```

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('pointer:move', (x, y, meshInstance) => {
console.log(`Pointer was moving on ${meshInstance.node.name} at ${x}, ${y}`);
});
```

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('pointer:up', (x, y, meshInstance) => {
console.log(`Pointer was up on ${meshInstance.node.name} at ${x}, ${y}`);
})
```

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('position:update', (position) => {
console.log(`The gizmo's position was updated to ${position}`);
})
```

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('rotation:update', (rotation) => {
console.log(`The gizmo's rotation was updated to ${rotation}`);
});
```

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('scale:update', (scale) => {
console.log(`The gizmo's scale was updated to ${scale}`);
});
```

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('nodes:attach', () => {
console.log('Graph nodes attached');
});
```

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.on('nodes:detach', () => {
console.log('Graph nodes detached');
});
```

```javascript
const gizmo = new pc.TransformGizmo(camera, layer);
gizmo.on('render:update', () => {
console.log('Gizmo render has been updated');
});
```

### _onPointerDown()

Sets the gizmo render layer.

#### 매개변수

- `layer`: `Layer` - The layer to render the gizmo.
- `e`: `PointerEvent` - The pointer event.

### _onPointerMove()

#### 매개변수

- `e`: `PointerEvent` - The pointer event.

### _onPointerUp()

#### 매개변수

- `e`: `PointerEvent` - The pointer event.

### _updatePosition()

### _updateRotation()

### _updateScale()

### _getSelection()

#### 매개변수

- `x`: `number` - The x coordinate.
- `y`: `number` - The y coordinate.

#### 반환

`MeshInstance[]`: - The mesh instances.

### attach()

Attach an array of graph nodes to the gizmo.

#### 매개변수

- `nodes` (선택사항): `GraphNode[] | GraphNode` - The graph nodes. Defaults to [].

#### 예제

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.attach([boxA, boxB]);
```

### detach()

Detaches all graph nodes from the gizmo.

#### 예제

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.attach([boxA, boxB]);
gizmo.detach();
```

### prerender()

Pre-render method. This is called before the gizmo is rendered.

#### 예제

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.attach([boxA, boxB]);
gizmo.prerender();
```

### update()

Updates the gizmo position, rotation, and scale.

#### 예제

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.attach([boxA, boxB]);
gizmo.update();
```

### destroy()

Detaches all graph nodes and destroys the gizmo instance.

#### 예제

```javascript
const gizmo = new pc.Gizmo(camera, layer);
gizmo.attach([boxA, boxB]);
gizmo.destroy();
```

## 정적 속성

### EVENT_POINTERDOWN

### EVENT_POINTERMOVE

Fired when the pointer is moving over the gizmo.

### EVENT_POINTERUP

Fired when the pointer is up off the gizmo.

### EVENT_POSITIONUPDATE

Fired when the gizmo's position is updated.

### EVENT_ROTATIONUPDATE

Fired when the gizmo's rotation is updated.

### EVENT_SCALEUPDATE

Fired when the gizmo's scale is updated.

### EVENT_NODESATTACH

Fired when graph nodes are attached.

### EVENT_NODESDETACH

Fired when graph nodes are detached.

### EVENT_RENDERUPDATE

Fired when when the gizmo render has updated.

