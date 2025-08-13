# Application

## 메서드

### 생성자

#### 매개변수

- `canvas`: `HTMLCanvasElement | OffscreenCanvas` - The canvas element.
- `options` (선택사항): `object` - The options object to configure the Application.
- `options.elementInput` (선택사항): `ElementInput` - Input handler for {@link ElementComponent}s.
- `options.keyboard` (선택사항): `Keyboard` - Keyboard handler for input.
- `options.mouse` (선택사항): `Mouse` - Mouse handler for input.
- `options.touch` (선택사항): `TouchDevice` - TouchDevice handler for input.
- `options.gamepads` (선택사항): `GamePads` - Gamepad handler for input.
- `options.scriptPrefix` (선택사항): `string` - Prefix to apply to script urls before loading.
- `options.assetPrefix` (선택사항): `string` - Prefix to apply to asset urls before loading.
- `options.graphicsDevice` (선택사항): `GraphicsDevice` - The graphics device used by the
- `options.graphicsDeviceOptions` (선택사항): `object` - Options object that is passed into the
- `options.scriptsOrder` (선택사항): `string[]` - Scripts in order of loading first.

#### 예제

```javascript
// Engine-only example: create the application manually
const app = new pc.Application(canvas, options);

// Start the application's main loop
app.start();
```

