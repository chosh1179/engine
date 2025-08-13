# ScriptComponent

**카테고리:** Script

## 메서드

### 생성자

#### 매개변수

- `system`: `ScriptComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

#### 예제

```javascript
entity.script.on('create', (name, scriptInstance) => {
console.log(`Instance of script '${name}' created`);
});
```

```javascript
entity.script.on('create:player', (scriptInstance) => {
console.log(`Instance of script 'player' created`);
});
```

```javascript
entity.script.on('destroy', (name, scriptInstance) => {
console.log(`Instance of script '${name}' destroyed`);
});
```

```javascript
entity.script.on('destroy:player', (scriptInstance) => {
console.log(`Instance of script 'player' destroyed`);
});
```

```javascript
entity.script.on('enable', () => {
console.log(`Script component of entity '${entity.name}' has been enabled`);
});
```

```javascript
entity.script.on('disable', () => {
console.log(`Script component of entity '${entity.name}' has been disabled`);
});
```

```javascript
entity.script.on('remove', () => {
console.log(`Script component removed from entity '${entity.name}'`);
});
```

```javascript
entity.script.on('state', (enabled) => {
console.log(`Script component of entity '${entity.name}' changed state to '${enabled}'`);
});
```

```javascript
entity.script.on('move', (name, scriptInstance, newIndex, oldIndex) => {
console.log(`Script '${name}' moved from index '${oldIndex}' to '${newIndex}'`);
});
```

```javascript
entity.script.on('move:player', (scriptInstance, newIndex, oldIndex) => {
console.log(`Script 'player' moved from index '${oldIndex}' to '${newIndex}'`);
});
```

```javascript
entity.script.on('error', (scriptInstance, exception, methodName) => {
console.log(`Script error: ${exception} in method '${methodName}'`);
});
```

### _insertScriptInstance()

Holds all script instances for this component.

#### 매개변수

- `scriptInstance`: `object` - The script instance.
- `index`: `number` - The index where to insert the script at. If -1, append it at the end.
- `scriptsLength`: `number` - The length of the scripts array.

### has()

Detect if script is attached to an entity.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type of {@link ScriptType}.

#### 반환

`boolean`: If script is attached to an entity.

#### 예제

```javascript
if (entity.script.has('playerController')) {
// entity has script
}
```

### get()

Get a script instance (if attached).

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type of {@link ScriptType}.

#### 반환

`ScriptType|null`: If script is attached, the instance is returned. Otherwise null

#### 예제

```javascript
const controller = entity.script.get('playerController');
```

### create()

Create a script instance and attach to an entity script component.

#### 매개변수

- `nameOrType`: `string|typeof Script` - The name or type of {@link Script}.
- `args` (선택사항): `object` - Object with arguments for a script.
- `args.enabled` (선택사항): `boolean` - If script instance is enabled after creation. Defaults to
- `args.attributes` (선택사항): `object` - Object with values for attributes (if any), where key is
- `args.properties` (선택사항): `object` - Object with values that are **assigned** to the script instance.
- `args.preloading` (선택사항): `boolean` - If script instance is created during preload. If true,
- `args.ind` (선택사항): `number` - The index where to insert the script instance at. Defaults to

#### 반환

`ScriptType|null`: Returns an instance of a {@link ScriptType} if successfully

#### 예제

```javascript
entity.script.create('playerController', {
attributes: {
speed: 4
}
});
```

### destroy()

Destroy the script instance that is attached to an entity.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type of {@link ScriptType}.

#### 반환

`boolean`: If it was successfully destroyed.

#### 예제

```javascript
entity.script.destroy('playerController');
```

### swap()

Swap the script instance.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type of {@link ScriptType}.

#### 반환

`boolean`: If it was successfully swapped.

### resolveDuplicatedEntityReferenceProperties()

When an entity is cloned and it has entity script attributes that point to other entities in the same subtree that is cloned, then we want the new script attributes to point at the cloned entities. This method remaps the script attributes for this entity and it assumes that this entity is the result of the clone operation.

#### 매개변수

- `oldScriptComponent`: `ScriptComponent` - The source script component that belongs to
- `duplicatedIdsMap`: `object` - A dictionary with guid-entity values that contains the

### move()

Move script instance to different position to alter update order of scripts within entity.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type of {@link ScriptType}.
- `ind`: `number` - New position index.

#### 반환

`boolean`: If it was successfully moved.

#### 예제

```javascript
entity.script.move('playerController', 0);
```

## 정적 속성

### EVENT_CREATE

**타입:** `Map<string, object>`

### EVENT_DESTROY

Fired when a {@link ScriptType} instance is destroyed and removed from the script component. This event is available in two forms. They are as follows: 1. `destroy` - Fired when a script instance is destroyed. The name of the script type and the script type instance are passed as arguments. 2. `destroy:[name]` - Fired when a script instance is destroyed that has the specified script type name. The script instance is passed as an argument.

### EVENT_ENABLE

Fired when the script component becomes enabled. This event does not take into account the enabled state of the entity or any of its ancestors.

### EVENT_DISABLE

Fired when the script component becomes disabled. This event does not take into account the enabled state of the entity or any of its ancestors.

### EVENT_REMOVE

Fired when the script component has been removed from its entity.

### EVENT_STATE

Fired when the script component changes state to enabled or disabled. The handler is passed the new boolean enabled state of the script component. This event does not take into account the enabled state of the entity or any of its ancestors.

### EVENT_MOVE

Fired when the index of a {@link ScriptType} instance is changed in the script component. This event is available in two forms. They are as follows: 1. `move` - Fired when a script instance is moved. The name of the script type, the script type instance, the new index and the old index are passed as arguments. 2. `move:[name]` - Fired when a specifically named script instance is moved. The script instance, the new index and the old index are passed as arguments.

### EVENT_ERROR

Fired when a {@link ScriptType} instance had an exception. The handler is passed the script instance, the exception and the method name that the exception originated from.

