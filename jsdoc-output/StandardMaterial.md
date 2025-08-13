# StandardMaterial

**카테고리:** Graphics

## 속성

### onUpdateShader

**타입:** `UpdateShaderCallback|undefined`

## 메서드

### 생성자

#### 매개변수

- `options`: `StandardMaterialOptions` - An object with shader generator settings (based on current

#### 반환

`StandardMaterialOptions`: Returned settings will be used by the shader.

#### 예제

```javascript
// Create a new Standard material
const material = new pc.StandardMaterial();

// Update the material's diffuse and specular properties
material.diffuse.set(1, 0, 0);
material.specular.set(1, 1, 1);

// Notify the material that it has been modified
material.update();
```

```javascript
// Create a new Standard material
const material = new pc.StandardMaterial();

// Assign a texture to the diffuse slot
material.diffuseMap = texture;

// Use the alpha channel of the texture for alpha testing with a reference value of 0.5
material.opacityMap = texture;
material.alphaTest = 0.5;

// Notify the material that it has been modified
material.update();
```

### copy()

Copy a `StandardMaterial`.

#### 매개변수

- `source`: `StandardMaterial` - The material to copy from.

#### 반환

`StandardMaterial`: The destination material.

### setAttribute()

Sets a vertex shader attribute on a material.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `semantic`: `string` - Semantic to map the vertex data. Must match with the semantic set

#### 예제

```javascript
mesh.setVertexStream(pc.SEMANTIC_ATTR15, offset, 3);
material.setAttribute('offset', pc.SEMANTIC_ATTR15);
```

### destroy()

Removes this material from the scene and possibly frees up memory from its shaders (if there are no other materials using it).

