# ScriptRegistry

**카테고리:** Script

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - Application to attach registry to.

### addSchema()

Registers a schema against a script instance.

#### 매개변수

- `id`: `string` - The key to use to store the schema
- `schema`: `AttributeSchema` - An schema definition for the script

### getSchema()

Returns a schema for a given script name.

#### 매개변수

- `id`: `string` - The key to store the schema under

#### 반환

`AttributeSchema | undefined`: - The schema stored under the key

### add()

Add {@link ScriptType} to registry. Note: when {@link createScript} is called, it will add the {@link ScriptType} to the registry automatically. If a script already exists in registry, and the new script has a `swap` method defined, it will perform code hot swapping automatically in async manner.

#### 매개변수

- `script`: `typeof ScriptType` - Script Type that is created

#### 반환

`boolean`: True if added for the first time or false if script already exists.

#### 예제

```javascript
var PlayerController = pc.createScript('playerController');
// playerController Script Type will be added to pc.ScriptRegistry automatically
console.log(app.scripts.has('playerController')); // outputs true
```

### remove()

Remove {@link ScriptType}.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type

#### 반환

`boolean`: True if removed or False if already not in registry.

#### 예제

```javascript
app.scripts.remove('playerController');
```

### get()

Get {@link ScriptType} by name.

#### 매개변수

- `name`: `string` - Name of a {@link ScriptType}.

#### 반환

`typeof ScriptType`: The Script Type if it exists in the

#### 예제

```javascript
var PlayerController = app.scripts.get('playerController');
```

### has()

Check if a {@link ScriptType} with the specified name is in the registry.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type

#### 반환

`boolean`: True if {@link ScriptType} is in registry.

#### 예제

```javascript
if (app.scripts.has('playerController')) {
// playerController is in pc.ScriptRegistry
}
```

### list()

Get list of all {@link ScriptType}s from registry.

#### 반환

`Array<typeof ScriptType>`: list of all {@link ScriptType}s

#### 예제

```javascript
// logs array of all Script Type names available in registry
console.log(app.scripts.list().map(function (o) {
return o.name;
}));
```

