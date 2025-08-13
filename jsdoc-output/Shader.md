# Shader

**카테고리:** Graphics

## 속성

### meshUniformBufferFormat

**타입:** `UniformBufferFormat`

### meshBindGroupFormat

**타입:** `BindGroupFormat`

Format of the bind group for the mesh bind group.

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this shader.
- `definition`: `object` - The shader definition from which to build the shader.
- `definition.name` (선택사항): `string` - The name of the shader.
- `definition.attributes` (선택사항): `Object<string, string>` - Object detailing the mapping of
- `definition.vshader` (선택사항): `string` - Vertex shader source (GLSL code). Optional when
- `definition.fshader` (선택사항): `string` - Fragment shader source (GLSL code). Optional when
- `definition.cshader` (선택사항): `string` - Compute shader source (WGSL code). Only supported on
- `definition.vincludes` (선택사항): `Map<string, string>` - A map containing key-value pairs of
- `definition.fincludes` (선택사항): `Map<string, string>` - A map containing key-value pairs
- `definition.cincludes` (선택사항): `Map<string, string>` - A map containing key-value pairs
- `definition.useTransformFeedback` (선택사항): `boolean` - Specifies that this shader outputs
- `definition.fragmentOutputTypes` (선택사항): `string | string[]` - Fragment shader output types,
- `definition.shaderLanguage` (선택사항): `string` - Specifies the shader language of vertex and

#### 예제

```javascript
// Create a shader that renders primitives with a solid red color

// Vertex shader
const vshader = `
attribute vec3 aPosition;

void main(void) {
gl_Position = vec4(aPosition, 1.0);
}
`;

// Fragment shader
const fshader = `
precision ${graphicsDevice.precision} float;

void main(void) {
gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
}
`;

const shaderDefinition = {
attributes: {
aPosition: pc.SEMANTIC_POSITION
},
vshader,
fshader
};

const shader = new pc.Shader(graphicsDevice, shaderDefinition);
```

### init()

Initialize a shader back to its default state.

### destroy()

Frees resources associated with this shader.

### loseContext()

Called when the WebGL context was lost. It releases all context related resources.

