# AppBase

## 속성

### _soundManager

**타입:** `AppBase|null`

### frameRequestId

**타입:** `Object<string, Entity>`

Stores all entities that have been created for this app by guid.

### renderer

**타입:** `number`

Scales the global time delta. Defaults to 1.

### stats

**타입:** `string[]`

Scripts in order of loading first.

### graphicsDevice

**타입:** `boolean`

When true, the application's render function is called every frame. Setting autoRender to false is useful to applications where the rendered image may often be unchanged over time. This can heavily reduce the application's load on the CPU and GPU. Defaults to true.

### root

**타입:** `Entity`

The root entity of the application.

### scene

**타입:** `Scene`

The scene managed by the application.

### assets

**타입:** `Lightmapper|null`

The run-time lightmapper.

### bundles

**타입:** `BundleRegistry`

The bundle registry managed by the application.

## 메서드

### 생성자

#### 매개변수

- `err`: `string|null` - The error message in the case where the loading or parsing fails.
- `timestamp` (선택사항): `number` - The timestamp supplied by requestAnimationFrame.
- `frame` (선택사항): `XRFrame` - XRFrame from requestAnimationFrame callback.
- `canvas`: `HTMLCanvasElement | OffscreenCanvas` - The canvas element.

#### 반환

`void`: */

#### 예제

```javascript
// Set the app to run at half speed
this.app.timeScale = 0.5;
```

```javascript
// Don't clamp inter-frame times of 200ms or less
this.app.maxDeltaTime = 0.2;
```

```javascript
// Disable rendering every frame and only render on a keydown event
this.app.autoRender = false;
this.app.keyboard.on('keydown', (event) => {
this.app.renderNextFrame = true;
});
```

```javascript
// Render the scene only while space key is pressed
if (this.app.keyboard.isPressed(pc.KEY_SPACE)) {
this.app.renderNextFrame = true;
}
```

```javascript
// Return the first entity called 'Camera' in a depth-first search of the scene hierarchy
const camera = this.app.root.findByName('Camera');
```

```javascript
// Set the fog type property of the application's scene
this.app.scene.fog.type = pc.FOG_LINEAR;
```

```javascript
// Search the asset registry for all assets with the tag 'vehicle'
const vehicleAssets = this.app.assets.findByTag('vehicle');
```

```javascript
// Search the scene registry for a item with the name 'racetrack1'
const sceneItem = this.app.scenes.find('racetrack1');

// Load the scene using the item's url
this.app.scenes.loadScene(sceneItem.url);
```

```javascript
// Set global gravity to zero
this.app.systems.rigidbody.gravity.set(0, 0, 0);
```

```javascript
// Set the global sound volume to 50%
this.app.systems.sound.volume = 0.5;
```

```javascript
// check if VR is available
if (app.xr.isAvailable(pc.XRTYPE_VR)) {
// VR is available
}
```

```javascript
const app = new pc.AppBase(canvas);

const options = new AppOptions();
app.init(options);

// Start the application's main loop
app.start();
```

### init()

Initialize the app.

#### 매개변수

- `appOptions`: `AppOptions` - Options specifying the init parameters for the app.

### _initDefaultMaterial()

Get the current application. In the case where there are multiple running applications, the function can get an application based on a supplied canvas id. This function is particularly useful when the current Application is not readily available. For example, in the JavaScript console of the browser's developer tools.

#### 매개변수

- `id` (선택사항): `string` - If defined, the returned application should use the canvas which has

#### 반환

`AppBase|undefined`: The running application, if any.

#### 예제

```javascript
const app = pc.AppBase.getApplication();
```

### configure()

#### 매개변수

- `url`: `string` - The URL of the configuration file to load.
- `callback`: `ConfigureAppCallback` - The Function called when the configuration file is

### preload()

Load all assets in the asset registry that are marked as 'preload'.

#### 매개변수

- `callback`: `PreloadAppCallback` - Function called when all assets are loaded.

### _loadLibraries()

#### 매개변수

- `urls`: `string[]` - List of URLs to load.
- `callback`: `Function` - Callback function.

### _parseScenes()

Insert scene name/urls into the registry.

#### 매개변수

- `scenes`: `*` - Scenes to add to the scene registry.

### _parseAssets()

Insert assets into registry.

#### 매개변수

- `assets`: `*` - Assets to insert.

### start()

Start the application. This function does the following: 1. Fires an event on the application named 'start' 2. Calls initialize for all components on entities in the hierarchy 3. Fires an event on the application named 'initialize' 4. Calls postInitialize for all components on entities in the hierarchy 5. Fires an event on the application named 'postinitialize' 6. Starts executing the main loop of the application This function is called internally by PlayCanvas applications made in the Editor but you will need to call start yourself if you are using the engine stand-alone.

#### 예제

```javascript
app.start();
```

### inputUpdate()

Update all input devices managed by the application.

#### 매개변수

- `dt`: `number` - The time in seconds since the last update.

### update()

Update the application. This function will call the update functions and then the postUpdate functions of all enabled components. It will then update the current state of all connected input devices. This function is called internally in the application's main loop and does not need to be called explicitly.

#### 매개변수

- `dt`: `number` - The time delta in seconds since the last frame.

### render()

Render the application's scene. More specifically, the scene's {@link LayerComposition} is rendered. This function is called internally in the application's main loop and does not need to be called explicitly.

### _fillFrameStatsBasic()

#### 매개변수

- `now`: `number` - The timestamp passed to the requestAnimationFrame callback.
- `dt`: `number` - The time delta in seconds since the last frame. This is subject to the
- `ms`: `number` - The time in milliseconds since the last frame.

### setCanvasFillMode()

Controls how the canvas fills the window and resizes when the window changes.

#### 매개변수

- `mode`: `string` - The mode to use when setting the size of the canvas. Can be:
- `width` (선택사항): `number` - The width of the canvas (only used when mode is {@link FILLMODE_NONE}).
- `height` (선택사항): `number` - The height of the canvas (only used when mode is {@link FILLMODE_NONE}).

### setCanvasResolution()

Change the resolution of the canvas, and set the way it behaves when the window is resized.

#### 매개변수

- `mode`: `string` - The mode to use when setting the resolution. Can be:
- `width` (선택사항): `number` - The horizontal resolution, optional in AUTO mode, if not provided
- `height` (선택사항): `number` - The vertical resolution, optional in AUTO mode, if not provided

### isHidden()

Queries the visibility of the window or tab in which the application is running.

#### 반환

`boolean`: True if the application is not visible and false otherwise.

### onVisibilityChange()

Called when the visibility state of the current tab/window changes.

### resizeCanvas()

Resize the application's canvas element in line with the current fill mode. - In {@link FILLMODE_KEEP_ASPECT} mode, the canvas will grow to fill the window as best it can while maintaining the aspect ratio. - In {@link FILLMODE_FILL_WINDOW} mode, the canvas will simply fill the window, changing aspect ratio. - In {@link FILLMODE_NONE} mode, the canvas will always match the size provided.

#### 매개변수

- `width` (선택사항): `number` - The width of the canvas. Only used if current fill mode is {@link FILLMODE_NONE}.
- `height` (선택사항): `number` - The height of the canvas. Only used if current fill mode is {@link FILLMODE_NONE}.

#### 반환

`object`: A object containing the values calculated to use as width and height.

### updateCanvasSize()

Updates the {@link GraphicsDevice} canvas size to match the canvas size on the document page. It is recommended to call this function when the canvas size changes (e.g on window resize and orientation change events) so that the canvas resolution is immediately updated.

### onLibrariesLoaded()

Event handler called when all code libraries have been loaded. Code libraries are passed into the constructor of the Application and the application won't start running or load packs until all libraries have been loaded.

### applySceneSettings()

Apply scene settings to the current scene. Useful when your scene settings are parsed or generated from a non-URL source.

#### 매개변수

- `settings`: `object` - The scene settings to be applied.
- `settings.physics`: `object` - The physics settings to be applied.
- `settings.physics.gravity`: `number[]` - The world space vector representing global
- `settings.render`: `object` - The rendering settings to be applied.
- `settings.render.global_ambient`: `number[]` - The color of the scene's ambient light.
- `settings.render.fog`: `string` - The type of fog used by the scene. Can be:
- `settings.render.fog_color`: `number[]` - The color of the fog (if enabled). Must be a
- `settings.render.fog_density`: `number` - The density of the fog (if enabled). This
- `settings.render.fog_start`: `number` - The distance from the viewpoint where linear fog
- `settings.render.fog_end`: `number` - The distance from the viewpoint where linear fog
- `settings.render.gamma_correction`: `number` - The gamma correction to apply when
- `settings.render.tonemapping`: `number` - The tonemapping transform to apply when
- `settings.render.exposure`: `number` - The exposure value tweaks the overall brightness
- `settings.render.skybox` (선택사항): `number|null` - The asset ID of the cube map texture to be
- `settings.render.skyboxIntensity`: `number` - Multiplier for skybox intensity.
- `settings.render.skyboxLuminance`: `number` - Lux (lm/m^2) value for skybox intensity when physical light units are enabled.
- `settings.render.skyboxMip`: `number` - The mip level of the skybox to be displayed.
- `settings.render.skyboxRotation`: `number[]` - Rotation of skybox.
- `settings.render.lightmapSizeMultiplier`: `number` - The lightmap resolution multiplier.
- `settings.render.lightmapMaxResolution`: `number` - The maximum lightmap resolution.
- `settings.render.lightmapMode`: `number` - The lightmap baking mode. Can be:
- `settings.render.ambientBake`: `boolean` - Enable baking ambient light into lightmaps.
- `settings.render.ambientBakeNumSamples`: `number` - Number of samples to use when baking ambient light.
- `settings.render.ambientBakeSpherePart`: `number` - How much of the sphere to include when baking ambient light.
- `settings.render.ambientBakeOcclusionBrightness`: `number` - Brightness of the baked ambient occlusion.
- `settings.render.ambientBakeOcclusionContrast`: `number` - Contrast of the baked ambient occlusion.
- `settings.render.ambientLuminance`: `number` - Lux (lm/m^2) value for ambient light intensity.
- `settings.render.clusteredLightingEnabled`: `boolean` - Enable clustered lighting.
- `settings.render.lightingShadowsEnabled`: `boolean` - If set to true, the clustered lighting will support shadows.
- `settings.render.lightingCookiesEnabled`: `boolean` - If set to true, the clustered lighting will support cookie textures.
- `settings.render.lightingAreaLightsEnabled`: `boolean` - If set to true, the clustered lighting will support area lights.
- `settings.render.lightingShadowAtlasResolution`: `number` - Resolution of the atlas texture storing all non-directional shadow textures.
- `settings.render.lightingCookieAtlasResolution`: `number` - Resolution of the atlas texture storing all non-directional cookie textures.
- `settings.render.lightingMaxLightsPerCell`: `number` - Maximum number of lights a cell can store.
- `settings.render.lightingShadowType`: `number` - The type of shadow filtering used by all shadows. Can be:
- `settings.render.lightingCells`: `Vec3` - Number of cells along each world space axis the space containing lights

#### 예제

```javascript
const settings = {
physics: {
gravity: [0, -9.8, 0]
},
render: {
fog_end: 1000,
tonemapping: 0,
skybox: null,
fog_density: 0.01,
gamma_correction: 1,
exposure: 1,
fog_start: 1,
global_ambient: [0, 0, 0],
skyboxIntensity: 1,
skyboxRotation: [0, 0, 0],
fog_color: [0, 0, 0],
lightmapMode: 1,
fog: 'none',
lightmapMaxResolution: 2048,
skyboxMip: 2,
lightmapSizeMultiplier: 16
}
};
app.applySceneSettings(settings);
```

### setAreaLightLuts()

Sets the area light LUT tables for this app.

#### 매개변수

- `ltcMat1`: `number[]` - LUT table of type `array` to be set.
- `ltcMat2`: `number[]` - LUT table of type `array` to be set.

### setSkybox()

Sets the skybox asset to current scene, and subscribes to asset load/change events.

#### 매개변수

- `asset`: `Asset` - Asset of type `skybox` to be set to, or null to remove skybox.

### _processTimestamp()

Provide an opportunity to modify the timestamp supplied by requestAnimationFrame.

#### 매개변수

- `timestamp` (선택사항): `number` - The timestamp supplied by requestAnimationFrame.

#### 반환

`number|undefined`: The modified timestamp.

### drawLine()

Draws a single line. Line start and end coordinates are specified in world space. The line will be flat-shaded with the specified color.

#### 매개변수

- `start`: `Vec3` - The start world space coordinate of the line.
- `end`: `Vec3` - The end world space coordinate of the line.
- `color` (선택사항): `Color` - The color of the line. It defaults to white if not specified.
- `depthTest` (선택사항): `boolean` - Specifies if the line is depth tested against the depth
- `layer` (선택사항): `Layer` - The layer to render the line into. Defaults to {@link LAYERID_IMMEDIATE}.

#### 예제

```javascript
// Render a 1-unit long white line
const start = new pc.Vec3(0, 0, 0);
const end = new pc.Vec3(1, 0, 0);
app.drawLine(start, end);
```

```javascript
// Render a 1-unit long red line which is not depth tested and renders on top of other geometry
const start = new pc.Vec3(0, 0, 0);
const end = new pc.Vec3(1, 0, 0);
app.drawLine(start, end, pc.Color.RED, false);
```

```javascript
// Render a 1-unit long white line into the world layer
const start = new pc.Vec3(0, 0, 0);
const end = new pc.Vec3(1, 0, 0);
const worldLayer = app.scene.layers.getLayerById(pc.LAYERID_WORLD);
app.drawLine(start, end, pc.Color.WHITE, true, worldLayer);
```

### drawLines()

Renders an arbitrary number of discrete line segments. The lines are not connected by each subsequent point in the array. Instead, they are individual segments specified by two points. Therefore, the lengths of the supplied position and color arrays must be the same and also must be a multiple of 2. The colors of the ends of each line segment will be interpolated along the length of each line.

#### 매개변수

- `positions`: `Vec3[]` - An array of points to draw lines between. The length of the
- `colors`: `Color[] | Color` - An array of colors or a single color. If an array is
- `depthTest` (선택사항): `boolean` - Specifies if the lines are depth tested against the depth
- `layer` (선택사항): `Layer` - The layer to render the lines into. Defaults to {@link LAYERID_IMMEDIATE}.

#### 예제

```javascript
// Render a single line, with unique colors for each point
const start = new pc.Vec3(0, 0, 0);
const end = new pc.Vec3(1, 0, 0);
app.drawLines([start, end], [pc.Color.RED, pc.Color.WHITE]);
```

```javascript
// Render 2 discrete line segments
const points = [
// Line 1
new pc.Vec3(0, 0, 0),
new pc.Vec3(1, 0, 0),
// Line 2
new pc.Vec3(1, 1, 0),
new pc.Vec3(1, 1, 1)
];
const colors = [
// Line 1
pc.Color.RED,
pc.Color.YELLOW,
// Line 2
pc.Color.CYAN,
pc.Color.BLUE
];
app.drawLines(points, colors);
```

### drawLineArrays()

Renders an arbitrary number of discrete line segments. The lines are not connected by each subsequent point in the array. Instead, they are individual segments specified by two points.

#### 매개변수

- `positions`: `number[]` - An array of points to draw lines between. Each point is
- `colors`: `number[]|Color` - A single color for all lines, or an array of colors to color
- `depthTest` (선택사항): `boolean` - Specifies if the lines are depth tested against the depth
- `layer` (선택사항): `Layer` - The layer to render the lines into. Defaults to {@link LAYERID_IMMEDIATE}.

#### 예제

```javascript
// Render 2 discrete line segments
const points = [
// Line 1
0, 0, 0,
1, 0, 0,
// Line 2
1, 1, 0,
1, 1, 1
];
const colors = [
// Line 1
1, 0, 0, 1,  // red
0, 1, 0, 1,  // green
// Line 2
0, 0, 1, 1,  // blue
1, 1, 1, 1   // white
];
app.drawLineArrays(points, colors);
```

### drawWireSphere()

Draws a wireframe sphere with center, radius and color.

#### 매개변수

- `center`: `Vec3` - The center of the sphere.
- `radius`: `number` - The radius of the sphere.
- `color` (선택사항): `Color` - The color of the sphere. It defaults to white if not specified.
- `segments` (선택사항): `number` - Number of line segments used to render the circles forming the
- `depthTest` (선택사항): `boolean` - Specifies if the sphere lines are depth tested against the
- `layer` (선택사항): `Layer` - The layer to render the sphere into. Defaults to {@link LAYERID_IMMEDIATE}.

#### 예제

```javascript
// Render a red wire sphere with radius of 1
const center = new pc.Vec3(0, 0, 0);
app.drawWireSphere(center, 1.0, pc.Color.RED);
```

### drawWireAlignedBox()

Draws a wireframe axis aligned box specified by min and max points and color.

#### 매개변수

- `minPoint`: `Vec3` - The min corner point of the box.
- `maxPoint`: `Vec3` - The max corner point of the box.
- `color` (선택사항): `Color` - The color of the sphere. It defaults to white if not specified.
- `depthTest` (선택사항): `boolean` - Specifies if the sphere lines are depth tested against the
- `layer` (선택사항): `Layer` - The layer to render the sphere into. Defaults to {@link LAYERID_IMMEDIATE}.
- `mat` (선택사항): `Mat4` - Matrix to transform the box before rendering.

#### 예제

```javascript
// Render a red wire aligned box
const min = new pc.Vec3(-1, -1, -1);
const max = new pc.Vec3(1, 1, 1);
app.drawWireAlignedBox(min, max, pc.Color.RED);
```

### drawMeshInstance()

Draw meshInstance at this frame

#### 매개변수

- `meshInstance`: `MeshInstance` - The mesh instance
- `layer` (선택사항): `Layer` - The layer to render the mesh instance into. Defaults to

### drawMesh()

Draw mesh at this frame.

#### 매개변수

- `mesh`: `Mesh` - The mesh to draw.
- `material`: `Material` - The material to use to render the mesh.
- `matrix`: `Mat4` - The matrix to use to render the mesh.
- `layer` (선택사항): `Layer` - The layer to render the mesh into. Defaults to {@link LAYERID_IMMEDIATE}.

### drawQuad()

Draw quad of size [-0.5, 0.5] at this frame.

#### 매개변수

- `matrix`: `Mat4` - The matrix to use to render the quad.
- `material`: `Material` - The material to use to render the quad.
- `layer` (선택사항): `Layer` - The layer to render the quad into. Defaults to {@link LAYERID_IMMEDIATE}.

### drawTexture()

Draws a texture at [x, y] position on screen, with size [width, height]. The origin of the screen is top-left [0, 0]. Coordinates and sizes are in projected space (-1 .. 1).

#### 매개변수

- `x`: `number` - The x coordinate on the screen of the top left corner of the texture.
- `y`: `number` - The y coordinate on the screen of the top left corner of the texture.
- `width`: `number` - The width of the rectangle of the rendered texture. Should be in the
- `height`: `number` - The height of the rectangle of the rendered texture. Should be in
- `texture`: `Texture` - The texture to render.
- `material`: `Material` - The material used when rendering the texture.
- `layer` (선택사항): `Layer` - The layer to render the texture into. Defaults to {@link LAYERID_IMMEDIATE}.
- `filterable` (선택사항): `boolean` - Indicate if the texture can be sampled using filtering.

### drawDepthTexture()

Draws a depth texture at [x, y] position on screen, with size [width, height]. The origin of the screen is top-left [0, 0]. Coordinates and sizes are in projected space (-1 .. 1).

#### 매개변수

- `x`: `number` - The x coordinate on the screen of the top left corner of the texture.
- `y`: `number` - The y coordinate on the screen of the top left corner of the texture.
- `width`: `number` - The width of the rectangle of the rendered texture. Should be in the
- `height`: `number` - The height of the rectangle of the rendered texture. Should be in
- `layer` (선택사항): `Layer` - The layer to render the texture into. Defaults to {@link LAYERID_IMMEDIATE}.

### destroy()

Destroys application and removes all event listeners at the end of the current engine frame update. However, if called outside of the engine frame update, calling destroy() will destroy the application immediately.

#### 예제

```javascript
app.destroy();
```

### getEntityFromIndex()

Get entity from the index by guid.

#### 매개변수

- `guid`: `string` - The GUID to search for.

#### 반환

`Entity`: The Entity with the GUID or null.

### _registerSceneImmediate()

#### 매개변수

- `scene`: `Scene` - The scene.

