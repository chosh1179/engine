# CameraComponent

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `transformMatrix`: `Mat4` - Output of the function.
- `view`: `number` - Type of view. Can be {@link VIEW_CENTER}, {@link VIEW_LEFT} or
- `system`: `CameraComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

#### 반환

`void`: */

### setShaderPass()

Sets the name of the shader pass the camera will use when rendering. In addition to existing names (see the parameter description), a new name can be specified, which creates a new shader pass with the given name. The name provided can only use alphanumeric characters and underscores. When a shader is compiled for the new pass, a define is added to the shader. For example, if the name is 'custom_rendering', the define 'CUSTOM_RENDERING_PASS' is added to the shader, allowing the shader code to conditionally execute code only when that shader pass is active. Another instance where this approach may prove useful is when a camera needs to render a more cost-effective version of shaders, such as when creating a reflection texture. To accomplish this, a callback on the material that triggers during shader compilation can be used. This callback can modify the shader generation options specifically for this shader pass. ```javascript const shaderPassId = camera.setShaderPass('custom_rendering'); material.onUpdateShader = function (options) { if (options.pass === shaderPassId) { options.litOptions.normalMapEnabled = false; options.litOptions.useSpecular = false; } return options; }; ```

#### 매개변수

- `name`: `string` - The name of the shader pass. Defaults to undefined, which is

#### 반환

`number`: The id of the shader pass.

### getShaderPass()

Shader pass name.

#### 반환

`string|undefined`: The name of the shader pass, or undefined if no shader pass is set.

### _enableDepthLayer()

Sets the render passes the camera uses for rendering, instead of its default rendering. Set this to null to return to the default behavior.

#### 매개변수

- `value`: `boolean` - True to increment the counter, false to decrement it.

#### 반환

`boolean`: True if the counter was incremented or decremented, false if the depth

### requestSceneColorMap()

Request the scene to generate a texture containing the scene color map. Note that this call is accumulative, and for each enable request, a disable request need to be called. Note that this setting is ignored when the {@link CameraComponent#renderPasses} is used.

#### 매개변수

- `enabled`: `boolean` - True to request the generation, false to disable it.

### requestSceneDepthMap()

Request the scene to generate a texture containing the scene depth map. Note that this call is accumulative, and for each enable request, a disable request need to be called. Note that this setting is ignored when the {@link CameraComponent#renderPasses} is used.

#### 매개변수

- `enabled`: `boolean` - True to request the generation, false to disable it.

### screenToWorld()

Convert a point from 2D screen space to 3D world space.

#### 매개변수

- `screenx`: `number` - X coordinate on PlayCanvas' canvas element. Should be in the range
- `screeny`: `number` - Y coordinate on PlayCanvas' canvas element. Should be in the range
- `cameraz`: `number` - The distance from the camera in world space to create the new
- `worldCoord` (선택사항): `Vec3` - 3D vector to receive world coordinate result.

#### 반환

`Vec3`: The world space coordinate.

#### 예제

```javascript
// Get the start and end points of a 3D ray fired from a screen click position
const start = entity.camera.screenToWorld(clickX, clickY, entity.camera.nearClip);
const end = entity.camera.screenToWorld(clickX, clickY, entity.camera.farClip);

// Use the ray coordinates to perform a raycast
app.systems.rigidbody.raycastFirst(start, end, function (result) {
console.log("Entity " + result.entity.name + " was selected");
});
```

### worldToScreen()

Convert a point from 3D world space to 2D screen space.

#### 매개변수

- `worldCoord`: `Vec3` - The world space coordinate.
- `screenCoord` (선택사항): `Vec3` - 3D vector to receive screen coordinate result.

#### 반환

`Vec3`: The screen space coordinate.

### onAppPrerender()

Called before application renders the scene.

### onLayersChanged()

#### 매개변수

- `oldComp`: `LayerComposition` - Old layer composition.
- `newComp`: `LayerComposition` - New layer composition.

### onLayerAdded()

#### 매개변수

- `layer`: `Layer` - The layer to add the camera to.

### onLayerRemoved()

#### 매개변수

- `layer`: `Layer` - The layer to remove the camera from.

### calculateAspectRatio()

Calculates aspect ratio value for a given render target.

#### 매개변수

- `rt` (선택사항): `RenderTarget|null` - Optional

#### 반환

`number`: The aspect ratio of the render target (or backbuffer).

### frameUpdate()

Prepare the camera for frame rendering.

#### 매개변수

- `rt` (선택사항): `RenderTarget|null` - Render

### startXr()

Attempt to start XR session with this camera.

#### 매개변수

- `type`: `string` - The type of session. Can be one of the following:
- `spaceType`: `string` - Reference space type. Can be one of the following:
- `options` (선택사항): `object` - Object with options for XR session initialization.
- `options.optionalFeatures` (선택사항): `string[]` - Optional features for XRSession start. It is
- `options.imageTracking` (선택사항): `boolean` - Set to true to attempt to enable {@link XrImageTracking}.
- `options.planeDetection` (선택사항): `boolean` - Set to true to attempt to enable {@link XrPlaneDetection}.
- `options.callback` (선택사항): `XrErrorCallback` - Optional callback function called once the
- `options.anchors` (선택사항): `boolean` - Optional boolean to attempt to enable {@link XrAnchors}.
- `options.depthSensing` (선택사항): `object` - Optional object with parameters to attempt to enable
- `options.depthSensing.usagePreference` (선택사항): `string` - Optional usage preference for depth
- `options.depthSensing.dataFormatPreference` (선택사항): `string` - Optional data format

#### 예제

```javascript
// On an entity with a camera component
this.entity.camera.startXr(pc.XRTYPE_VR, pc.XRSPACE_LOCAL, {
callback: (err) => {
if (err) {
// failed to start XR session
} else {
// in XR
}
}
});
```

### endXr()

Attempt to end XR session of this camera.

#### 매개변수

- `callback` (선택사항): `XrErrorCallback` - Optional callback function called once session is

#### 예제

```javascript
// On an entity with a camera component
this.entity.camera.endXr((err) => {
// not anymore in XR
});
```

### copy()

Function to copy properties from the source CameraComponent. Properties not copied: postEffects. Inherited properties not copied (all): system, entity, enabled.

#### 매개변수

- `source`: `CameraComponent` - The source component.

