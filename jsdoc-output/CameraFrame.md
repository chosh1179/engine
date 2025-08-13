# CameraFrame

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application.
- `cameraComponent`: `CameraComponent` - The camera component.

### destroy()

Destroys the camera frame, removing all render passes.

### createRenderPass()

Creates a render pass for the camera frame. Override this method to utilize a custom render pass, typically one that extends {@link RenderPassCameraFrame}.

#### 반환

`RenderPassCameraFrame`: - The render pass.

### update()

Sets the enabled state of the camera frame. Passing false will release associated resources.

