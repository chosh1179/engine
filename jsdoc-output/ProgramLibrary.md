# ProgramLibrary

## 메서드

### generateShaderDefinition()

#### 매개변수

- `generator`: `ShaderGenerator` - The generator to use.
- `name`: `string` - The unique name of the shader generator.
- `key`: `number` - A unique key representing the shader options.
- `options`: `object` - The shader options.

#### 반환

`object`: - The shader definition.

### removeFromCache()

Remove shader from the cache. This function does not destroy it, that is the responsibility of the caller.

#### 매개변수

- `shader`: `Shader` - The shader to be removed.

