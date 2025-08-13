# TransformFeedback

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `inputBuffer`: `VertexBuffer` - The input vertex buffer.
- `usage` (선택사항): `number` - The optional usage type of the output vertex buffer. Can be:

### destroy()

Creates a transform feedback ready vertex shader from code.

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used by the renderer.
- `vertexCode`: `string` - Vertex shader code. Should contain output variables starting with "out_".
- `name`: `string` - Unique name for caching the shader.

#### 반환

`Shader`: A shader to use in the process() function.

### process()

Runs the specified shader on the input buffer, writes results into the new buffer, then optionally swaps input/output.

#### 매개변수

- `shader`: `Shader` - A vertex shader to run. Should be created with
- `swap` (선택사항): `boolean` - Swap input/output buffer data. Useful for continuous buffer

