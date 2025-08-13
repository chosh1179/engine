# MorphInstance

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `morph`: `Morph` - The {@link Morph} to instance.

### destroy()

The morph with its targets, which is being instanced.

### clone()

Clones a MorphInstance. The returned clone uses the same {@link Morph} and weights are set to defaults.

#### 반환

`MorphInstance`: A clone of the specified MorphInstance.

### getWeight()

Gets current weight of the specified morph target.

#### 매개변수

- `key`: `string|number` - An identifier for the morph target. Either the weight index or

#### 반환

`number`: Weight.

### setWeight()

Sets weight of the specified morph target.

#### 매개변수

- `key`: `string|number` - An identifier for the morph target. Either the weight index or
- `weight`: `number` - Weight.

### _createShader()

Create the shader for texture based morphing.

#### 매개변수

- `maxCount`: `number` - Maximum bumber of textures to blend.

#### 반환

`Shader`: Shader.

### update()

Selects active morph targets and prepares morph for rendering. Called automatically by renderer.

