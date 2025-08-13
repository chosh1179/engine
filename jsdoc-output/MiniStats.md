# MiniStats

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application.
- `options` (선택사항): `MiniStatsOptions` - Options for the MiniStats instance.

#### 예제

```javascript
// create a new MiniStats instance using default options
const miniStats = new pc.MiniStats(app);
```

### destroy()

Destroy the MiniStats instance.

#### 예제

```javascript
miniStats.destroy();
```

### initGraphs()

Returns the default options for MiniStats. The default options configure the overlay to show the following graphs: - CPU utilization - GPU utilization - Overall frame time - Draw call count

#### 매개변수

- `app`: `AppBase` - The application.
- `device`: `GraphicsDevice` - The graphics device.
- `options`: `object` - Options for the MiniStats instance.

#### 반환

`object`: The default options for MiniStats.

#### 예제

```javascript
const options = pc.MiniStats.getDefaultOptions();
```

### render()

Render the MiniStats overlay. This is called automatically when the `postrender` event is fired by the application.

### resize()

Resize the MiniStats overlay.

#### 매개변수

- `width`: `number` - The new width.
- `height`: `number` - The new height.
- `showGraphs`: `boolean` - Whether to show the graphs.

### updateDiv()

Update the size and position of the MiniStats overlay. This is called automatically when the `resizecanvas` event is fired by the graphics device.

### loseContext()

Called when the graphics device is lost.

### postRender()

Called when the `postrender` event is fired by the application.

