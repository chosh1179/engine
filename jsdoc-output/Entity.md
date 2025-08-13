# Entity

## 속성

### anim

**타입:** `GraphNode[]`

### animation

**타입:** `AnimationComponent|undefined`

Gets the {@link AnimationComponent} attached to this entity.

### audiolistener

**타입:** `AudioListenerComponent|undefined`

Gets the {@link AudioListenerComponent} attached to this entity.

### button

**타입:** `ButtonComponent|undefined`

Gets the {@link ButtonComponent} attached to this entity.

### camera

**타입:** `CameraComponent|undefined`

Gets the {@link CameraComponent} attached to this entity.

### collision

**타입:** `CollisionComponent|undefined`

Gets the {@link CollisionComponent} attached to this entity.

### element

**타입:** `ElementComponent|undefined`

Gets the {@link ElementComponent} attached to this entity.

### gsplat

**타입:** `GSplatComponent|undefined`

Gets the {@link GSplatComponent} attached to this entity.

### layoutchild

**타입:** `LayoutChildComponent|undefined`

Gets the {@link LayoutChildComponent} attached to this entity.

### layoutgroup

**타입:** `LayoutGroupComponent|undefined`

Gets the {@link LayoutGroupComponent} attached to this entity.

### light

**타입:** `LightComponent|undefined`

Gets the {@link LightComponent} attached to this entity.

### model

**타입:** `ModelComponent|undefined`

Gets the {@link ModelComponent} attached to this entity.

### particlesystem

**타입:** `ParticleSystemComponent|undefined`

Gets the {@link ParticleSystemComponent} attached to this entity.

### render

**타입:** `RenderComponent|undefined`

Gets the {@link RenderComponent} attached to this entity.

### rigidbody

**타입:** `RigidBodyComponent|undefined`

Gets the {@link RigidBodyComponent} attached to this entity.

### screen

**타입:** `ScreenComponent|undefined`

Gets the {@link ScreenComponent} attached to this entity.

### script

**타입:** `ScriptComponent|undefined`

Gets the {@link ScriptComponent} attached to this entity.

### scrollbar

**타입:** `ScrollbarComponent|undefined`

Gets the {@link ScrollbarComponent} attached to this entity.

### scrollview

**타입:** `ScrollViewComponent|undefined`

Gets the {@link ScrollViewComponent} attached to this entity.

### sound

**타입:** `SoundComponent|undefined`

Gets the {@link SoundComponent} attached to this entity.

### sprite

**타입:** `SpriteComponent|undefined`

Gets the {@link SpriteComponent} attached to this entity.

### _app

**타입:** `Object<string, Component>`

Component storage.

## 메서드

### 생성자

#### 매개변수

- `a`: `Component` - First object with `order` property.
- `b`: `Component` - Second object with `order` property.
- `arr`: `Array<Component>` - Array to be sorted in place where each element contains
- `a`: `Array<Component>` - Array to return back to pool.
- `name` (선택사항): `string` - The non-unique name of the entity, default is "Untitled".
- `app` (선택사항): `AppBase` - The application the entity belongs to, default is the current

#### 반환

`number`: A number indicating the relative position.

#### 예제

```javascript
entity.on('destroy', (e) => {
console.log(`Entity ${e.name} has been destroyed`);
});
```

```javascript
const entity = new pc.Entity();

// Add a Component to the Entity
entity.addComponent('camera', {
fov: 45,
nearClip: 1,
farClip: 10000
});

// Add the Entity into the scene graph
app.root.addChild(entity);

// Move the entity
entity.translate(10, 0, 0);

// Or translate it by setting its position directly
const p = entity.getPosition();
entity.setPosition(p.x + 10, p.y, p.z);

// Change the entity's rotation in local space
const e = entity.getLocalEulerAngles();
entity.setLocalEulerAngles(e.x, e.y + 90, e.z);

// Or use rotateLocal
entity.rotateLocal(0, 90, 0);
```

### addComponent()

Create a new component and add it to the entity. Use this to add functionality to the entity like rendering a model, playing sounds and so on.

#### 매개변수

- `type`: `string` - The name of the component to add. Valid strings are:
- `data` (선택사항): `object` - The initialization data for the specific component type. Refer to

#### 반환

`Component|null`: The new Component that was attached to the entity or null if there

#### 예제

```javascript
const entity = new pc.Entity();

// Add a light component with default properties
entity.addComponent("light");

// Add a camera component with some specified properties
entity.addComponent("camera", {
fov: 45,
clearColor: new pc.Color(1, 0, 0)
});
```

### removeComponent()

Remove a component from the Entity.

#### 매개변수

- `type`: `string` - The name of the Component type.

#### 예제

```javascript
const entity = new pc.Entity();
entity.addComponent("light"); // add new light component

entity.removeComponent("light"); // remove light component
```

### findComponent()

Search the entity and all of its descendants for the first component of specified type.

#### 매개변수

- `type`: `string` - The name of the component type to retrieve.

#### 반환

`Component`: A component of specified type, if the entity or any of its descendants

#### 예제

```javascript
// Get the first found light component in the hierarchy tree that starts with this entity
const light = entity.findComponent("light");
```

### findComponents()

Search the entity and all of its descendants for all components of specified type.

#### 매개변수

- `type`: `string` - The name of the component type to retrieve.

#### 반환

`Component[]`: All components of specified type in the entity or any of its

#### 예제

```javascript
// Get all light components in the hierarchy tree that starts with this entity
const lights = entity.findComponents("light");
```

### findScript()

Search the entity and all of its descendants for the first script instance of specified type.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type of {@link ScriptType}.

#### 반환

`ScriptType|undefined`: A script instance of specified type, if the entity or any of

#### 예제

```javascript
// Get the first found "playerController" instance in the hierarchy tree that starts with this entity
const controller = entity.findScript("playerController");
```

### findScripts()

Search the entity and all of its descendants for all script instances of specified type.

#### 매개변수

- `nameOrType`: `string|typeof ScriptType` - The name or type of {@link ScriptType}.

#### 반환

`ScriptType[]`: All script instances of specified type in the entity or any of its

#### 예제

```javascript
// Get all "playerController" instances in the hierarchy tree that starts with this entity
const controllers = entity.findScripts("playerController");
```

### getGuid()

Get the GUID value for this Entity.

#### 반환

`string`: The GUID of the Entity.

### setGuid()

Set the GUID value for this Entity. Note that it is unlikely that you should need to change the GUID value of an Entity at run-time. Doing so will corrupt the graph this Entity is in.

#### 매개변수

- `guid`: `string` - The GUID to assign to the Entity.

### _notifyHierarchyStateChanged()

#### 매개변수

- `node`: `GraphNode` - The node to update.
- `enabled`: `boolean` - Enable or disable the node.

### _onHierarchyStateChanged()

#### 매개변수

- `enabled`: `boolean` - Enable or disable the node.

### findByGuid()

Find a descendant of this entity with the GUID.

#### 매개변수

- `guid`: `string` - The GUID to search for.

#### 반환

`Entity|null`: The entity with the matching GUID or null if no entity is found.

### destroy()

Destroy the entity and all of its descendants. First, all of the entity's components are disabled and then removed. Then, the entity is removed from the hierarchy. This is then repeated recursively for all descendants of the entity. The last thing the entity does is fire the `destroy` event.

#### 예제

```javascript
const firstChild = this.entity.children[0];
firstChild.destroy(); // destroy child and all of its descendants
```

### clone()

Create a deep copy of the Entity. Duplicate the full Entity hierarchy, with all Components and all descendants. Note, this Entity is not in the hierarchy and must be added manually.

#### 반환

`this`: A new Entity which is a deep copy of the original.

#### 예제

```javascript
const e = this.entity.clone();

// Add clone as a sibling to the original
this.entity.parent.addChild(e);
```

### _cloneRecursively()

#### 매개변수

- `duplicatedIdsMap`: `Object<string, Entity>` - A map of original entity GUIDs to cloned

#### 반환

`this`: A new Entity which is a deep copy of the original.

## 정적 속성

### EVENT_DESTROY

**타입:** `GraphNode[]`

