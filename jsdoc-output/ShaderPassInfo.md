# ShaderPassInfo

## 속성

### index

**타입:** `number`

## 메서드

### 생성자

#### 매개변수

- `name`: `string` - The name, for example 'depth'. Must contain only letters, numbers,
- `index`: `number` - Index from ShaderPass#nextIndex.
- `options` (선택사항): `object` - Options for additional configuration of the shader pass.
- `options.isForward` (선택사항): `boolean` - Whether the pass is forward.
- `options.isShadow` (선택사항): `boolean` - Whether the pass is shadow.
- `options.lightType` (선택사항): `boolean` - Type of light, for example `pc.LIGHTTYPE_DIRECTIONAL`.
- `options.shadowType` (선택사항): `boolean` - Type of shadow, for example `pc.SHADOW_PCF3_32F`.

### allocate()

Class responsible for management of shader passes, associated with a device.

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device.
- `name`: `string` - A name of the shader pass.
- `options` (선택사항): `object` - Options for the shader pass, which are added as properties to the

#### 반환

` ShaderPass `: The shader pass instance for the specified device.

### getByIndex()

Return the shader pass info for the specified index.

#### 매개변수

- `index`: `number` - The shader pass index.

#### 반환

`ShaderPassInfo`: - The shader pass info.

