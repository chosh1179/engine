# CollisionComponent

**카테고리:** Physics

## 메서드

### 생성자

#### 매개변수

- `system`: `CollisionComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

#### 예제

```javascript
entity.collision.on('contact', (result) => {
console.log(`Contact between ${entity.name} and ${result.other.name}`);
});
```

```javascript
entity.collision.on('collisionstart', (result) => {
console.log(`${entity.name} started touching ${result.other.name}`);
});
```

```javascript
entity.collision.on('collisionend', (other) => {
console.log(`${entity.name} stopped touching ${other.name}`);
});
```

```javascript
entity.collision.on('triggerenter', (other) => {
console.log(`${other.name} entered trigger volume ${entity.name}`);
});
```

```javascript
entity.collision.on('triggerleave', (other) => {
console.log(`${other.name} exited trigger volume ${entity.name}`);
});
```

### _setValue()

### onSetType()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetHalfExtents()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetOffset()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetRadius()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetHeight()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetAxis()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetAsset()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetRenderAsset()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetModel()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onSetRender()

#### 매개변수

- `name`: `string` - Property name.
- `oldValue`: `*` - Previous value of the property.
- `newValue`: `*` - New value of the property.

### onAssetRemoved()

#### 매개변수

- `asset`: `Asset` - Asset that was removed.

### onRenderAssetRemoved()

#### 매개변수

- `asset`: `Asset` - Asset that was removed.

### getCompoundChildShapeIndex()

#### 매개변수

- `shape`: `*` - Ammo shape.

#### 반환

`number|null`: The shape's index in the child array of the compound shape.

### _onInsert()

#### 매개변수

- `parent`: `GraphNode` - The parent node.

### getShapePosition()

Returns the world position for the collision shape, taking into account of any offsets.

#### 반환

`Vec3`: The world position for the collision shape.

### getShapeRotation()

Returns the world rotation for the collision shape, taking into account of any offsets.

#### 반환

`Quat`: The world rotation for the collision.

## 정적 속성

### EVENT_CONTACT

### EVENT_COLLISIONSTART

Fired when two rigid bodies start touching. The handler is passed the {@link ContactResult} object which contains details of the contact between the two rigid bodies.

### EVENT_COLLISIONEND

Fired when two rigid bodies stop touching. The handler is passed an {@link Entity} that represents the other rigid body involved in the collision.

### EVENT_TRIGGERENTER

Fired when a rigid body enters a trigger volume. The handler is passed an {@link Entity} representing the rigid body that entered this collision volume.

### EVENT_TRIGGERLEAVE

Fired when a rigid body exits a trigger volume. The handler is passed an {@link Entity} representing the rigid body that exited this collision volume.

