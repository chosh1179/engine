# XrInput

**카테고리:** XR

## 속성

### manager

**타입:** `XrManager`

### _onInputSourcesChangeEvt

**타입:** `XrInputSource[]`

## 메서드

### 생성자

#### 매개변수

- `manager`: `XrManager` - WebXR Manager.

#### 예제

```javascript
app.xr.input.on('add', (inputSource) => {
// new input source is added
});
```

```javascript
app.xr.input.on('remove', (inputSource) => {
// input source is removed
});
```

```javascript
const ray = new pc.Ray();
app.xr.input.on('select', (inputSource, evt) => {
ray.set(inputSource.getOrigin(), inputSource.getDirection());
if (obj.intersectsRay(ray)) {
// selected an object with input source
}
});
```

```javascript
app.xr.input.on('selectstart', (inputSource, evt) => {
console.log('Select started');
});
```

```javascript
app.xr.input.on('selectend', (inputSource, evt) => {
console.log('Select ended');
});
```

```javascript
app.xr.input.on('squeeze', (inputSource, evt) => {
console.log('Squeeze');
});
```

```javascript
app.xr.input.on('squeezestart', (inputSource, evt) => {
if (obj.containsPoint(inputSource.getPosition())) {
// grabbed an object
}
});
```

```javascript
app.xr.input.on('squeezeend', (inputSource, evt) => {
console.log('Squeeze ended');
});
```

### _onInputSourcesChange()

#### 매개변수

- `evt`: `XRInputSourcesChangeEvent` - WebXR input sources change event.

### _getByInputSource()

#### 매개변수

- `xrInputSource`: `XRInputSource` - Input source to search for.

#### 반환

`XrInputSource|null`: The input source that matches the given WebXR input source or

### _addInputSource()

#### 매개변수

- `xrInputSource`: `XRInputSource` - Input source to add.

### _removeInputSource()

#### 매개변수

- `xrInputSource`: `XRInputSource` - Input source to remove.

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

## 정적 속성

### EVENT_ADD

### EVENT_REMOVE

Fired when an {@link XrInputSource} is removed from the list. The handler is passed the {@link XrInputSource} that has been removed.

### EVENT_SELECT

Fired when {@link XrInputSource} has triggered primary action. This could be pressing a trigger button, or touching a screen. The handler is passed the {@link XrInputSource} that triggered the `select` event and the XRInputSourceEvent event from the WebXR API.

### EVENT_SELECTSTART

Fired when {@link XrInputSource} has started to trigger primary action. The handler is passed the {@link XrInputSource} that triggered the `selectstart` event and the XRInputSourceEvent event from the WebXR API.

### EVENT_SELECTEND

Fired when {@link XrInputSource} has ended triggering primary action. The handler is passed the {@link XrInputSource} that triggered the `selectend` event and the XRInputSourceEvent event from the WebXR API.

### EVENT_SQUEEZE

Fired when {@link XrInputSource} has triggered squeeze action. This is associated with "grabbing" action on the controllers. The handler is passed the {@link XrInputSource} that triggered the `squeeze` event and the XRInputSourceEvent event from the WebXR API.

### EVENT_SQUEEZESTART

Fired when {@link XrInputSource} has started to trigger squeeze action. The handler is passed the {@link XrInputSource} that triggered the `squeezestart` event and the XRInputSourceEvent event from the WebXR API.

### EVENT_SQUEEZEEND

Fired when {@link XrInputSource} has ended triggering squeeze action. The handler is passed the {@link XrInputSource} that triggered the `squeezeend` event and the XRInputSourceEvent event from the WebXR API.

