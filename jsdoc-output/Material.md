# Material

**카테고리:** Graphics

## 메서드

### 생성자

### getShaderChunks()

Returns true if the material has custom shader chunks.

#### 매개변수

- `shaderLanguage` (선택사항): `string` - Specifies the shader language of shaders. Defaults to

#### 반환

`ShaderChunkMap`: - The shader chunks for the specified shader language.

### copy()

Sets the version of the shader chunks. This should be a string containing the current engine major and minor version (e.g., '2.8' for engine v2.8.1) and ensures compatibility with the current engine version. When providing custom shader chunks, set this to the latest supported version. If a future engine release no longer supports the specified version, a warning will be issued. In that case, update your shader chunks to match the new format and set this to the latest version accordingly.

#### 매개변수

- `source`: `Material` - The material to copy.

#### 반환

`Material`: The destination material.

### clone()

Clone a material.

#### 반환

`this`: A newly cloned material.

### getShaderVariant()

#### 매개변수

- `params`: `ShaderVariantParams` - The parameters used to generate the shader variant.

### update()

Applies any changes made to the material's properties.

### getParameter()

Retrieves the specified shader parameter from a material.

#### 매개변수

- `name`: `string` - The name of the parameter to query.

#### 반환

`object`: The named parameter.

### setParameter()

Sets a shader parameter on a material.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `data`: `number|number[]|Float32Array|Texture` - The value for the specified parameter.

### deleteParameter()

Deletes a shader parameter on a material.

#### 매개변수

- `name`: `string` - The name of the parameter to delete.

### setDefine()

Adds or removes a define on the material. Defines can be used to enable or disable various parts of the shader code.

#### 매개변수

- `name`: `string` - The name of the define to set.
- `value`: `string|undefined|boolean` - The value of the define. If undefined or false, the

### getDefine()

Returns true if a define is enabled on the material, otherwise false.

#### 매개변수

- `name`: `string` - The name of the define to check.

#### 반환

`boolean`: The value of the define.

### destroy()

Removes this material from the scene and possibly frees up memory from its shaders (if there are no other materials using it).

### addMeshInstanceRef()

Registers mesh instance as referencing the material.

#### 매개변수

- `meshInstance`: `MeshInstance` - The mesh instance to register.

### removeMeshInstanceRef()

De-registers mesh instance as referencing the material.

#### 매개변수

- `meshInstance`: `MeshInstance` - The mesh instance to de-register.

