# WebglShader

## 메서드

### destroy()

#### 매개변수

- `shader`: `Shader` - The shader to free.

### loseContext()

Dispose the shader when the context has been lost.

### restoreContext()

Restore shader after the context has been obtained.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `shader`: `Shader` - The shader to restore.

### compile()

Compile shader programs.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `shader`: `Shader` - The shader to compile.

### link()

Link shader programs. This is called at a later stage, to allow many shaders to compile in parallel.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `shader`: `Shader` - The shader to compile.

### _compileShaderSource()

Compiles an individual shader.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `src`: `string` - The shader source code.
- `isVertexShader`: `boolean` - True if the shader is a vertex shader, false if it is a

#### 반환

`WebGLShader|null`: The compiled shader, or null if the device is lost.

### finalize()

Link the shader, and extract its attributes and uniform information.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `shader`: `Shader` - The shader to query.

#### 반환

`boolean`: True if the shader was successfully queried and false otherwise.

### _isCompiled()

Check the compilation status of a shader.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.
- `shader`: `Shader` - The shader to query.
- `glShader`: `WebGLShader` - The WebGL shader.
- `source`: `string` - The shader source code.
- `shaderType`: `string` - The shader type. Can be 'vertex' or 'fragment'.

#### 반환

`boolean`: True if the shader compiled successfully, false otherwise.

### isLinked()

Check the linking status of a shader.

#### 매개변수

- `device`: `WebglGraphicsDevice` - The graphics device.

#### 반환

`boolean`: True if the shader is already linked, false otherwise. Note that unless the

### _processError()

Truncate the WebGL shader compilation log to just include the error line plus the 5 lines before and after it.

#### 매개변수

- `src`: `string` - The shader source code.
- `infoLog`: `string` - The info log returned from WebGL on a failed shader compilation.

#### 반환

`Array`: An array where the first element is the 10 lines of code around the first

