# Scene

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this scene.

#### 예제

```javascript
app.scene.on('set:layers', (oldComp, newComp) => {
const list = newComp.layerList;
for (let i = 0; i < list.length; i++) {
const layer = list[i];
switch (layer.name) {
case 'MyLayer':
layer.onEnable = myOnEnableFunction;
layer.onDisable = myOnDisableFunction;
break;
case 'MyOtherLayer':
layer.clearColorBuffer = true;
break;
}
}
});
```

```javascript
app.scene.on('set:skybox', (oldSkybox) => {
console.log(`Skybox changed from ${oldSkybox.name} to ${app.scene.skybox.name}`);
});
```

```javascript
app.scene.on('prerender', (camera) => {
console.log(`Camera ${camera.entity.name} will render the scene`);
});
```

```javascript
app.scene.on('postrender', (camera) => {
console.log(`Camera ${camera.entity.name} rendered the scene`);
});
```

```javascript
app.scene.on('prerender:layer', (camera, layer, transparent) => {
console.log(`Camera ${camera.entity.name} will render the layer ${layer.name} (transparent: ${transparent})`);
});
```

```javascript
app.scene.on('postrender:layer', (camera, layer, transparent) => {
console.log(`Camera ${camera.entity.name} rendered the layer ${layer.name} (transparent: ${transparent})`);
});
```

```javascript
app.scene.on('precull', (camera) => {
console.log(`Visibility culling will be performed for camera ${camera.entity.name}`);
});
```

```javascript
app.scene.on('postcull', (camera) => {
console.log(`Visibility culling was performed for camera ${camera.entity.name}`);
});
```

### setSkybox()

#### 매개변수

- `cubemaps` (선택사항): `Texture[]` - An array of cubemaps corresponding to the skybox at

## 정적 속성

### EVENT_SETLAYERS

### EVENT_SETSKYBOX

Fired when the skybox is set. The handler is passed the {@link Texture} that is the previously used skybox cubemap texture. The new skybox cubemap texture is in the {@link Scene#skybox} property.

### EVENT_PRERENDER

Fired before the camera renders the scene. The handler is passed the {@link CameraComponent} that will render the scene.

### EVENT_POSTRENDER

Fired when the camera renders the scene. The handler is passed the {@link CameraComponent} that rendered the scene.

### EVENT_PRERENDER_LAYER

Fired before the camera renders a layer. The handler is passed the {@link CameraComponent}, the {@link Layer} that will be rendered, and a boolean parameter set to true if the layer is transparent. This is called during rendering to a render target or a default framebuffer, and additional rendering can be performed here, for example using {@link QuadRender#render}.

### EVENT_POSTRENDER_LAYER

Fired when the camera renders a layer. The handler is passed the {@link CameraComponent}, the {@link Layer} that will be rendered, and a boolean parameter set to true if the layer is transparent. This is called during rendering to a render target or a default framebuffer, and additional rendering can be performed here, for example using {@link QuadRender#render}.

### EVENT_PRECULL

Fired before visibility culling is performed for the camera.

### EVENT_POSTCULL

Fired after visibility culling is performed for the camera.

