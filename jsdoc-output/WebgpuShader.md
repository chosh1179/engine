# WebgpuShader

## 메서드

### 생성자

#### 매개변수

- `shader`: `Shader` - The shader.

### destroy()

Free the WebGPU resources associated with a shader.

#### 매개변수

- `shader`: `Shader` - The shader to free.

### loseContext()

Dispose the shader when the context has been lost.

### restoreContext()

Restore shader after the context has been obtained.

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `shader`: `Shader` - The shader to restore.

