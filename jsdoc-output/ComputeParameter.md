# ComputeParameter

## 속성

### name

**타입:** `ScopeId`

### countY

**타입:** `Map<string, ComputeParameter>`

### countZ

**타입:** `number|undefined`

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - * The graphics device.
- `shader`: `Shader` - The compute shader.
- `name` (선택사항): `string` - The name of the compute instance, used for debugging only.

### setParameter()

Sets a shader parameter on a compute instance.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `value`: `number|number[]|Float32Array|Texture|StorageBuffer|VertexBuffer|IndexBuffer` - * The value for the specified parameter.

### getParameter()

Returns the value of a shader parameter from the compute instance.

#### 매개변수

- `name`: `string` - The name of the parameter to get.

#### 반환

`number|number[]|Float32Array|Texture|StorageBuffer|VertexBuffer|IndexBuffer|undefined`: * The value of the specified parameter.

### deleteParameter()

Deletes a shader parameter from the compute instance.

#### 매개변수

- `name`: `string` - The name of the parameter to delete.

### applyParameters()

Apply the parameters to the scope.

### setupDispatch()

Prepare the compute work dispatch.

#### 매개변수

- `x`: `number` - X dimension of the grid of work-groups to dispatch.
- `y` (선택사항): `number` - Y dimension of the grid of work-groups to dispatch.
- `z` (선택사항): `number` - Z dimension of the grid of work-groups to dispatch.

