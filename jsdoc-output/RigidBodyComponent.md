# RigidBodyComponent

**카테고리:** Physics

## 메서드

### createBody()

#### 예제

```javascript
entity.rigidbody.on('contact', (result) => {
console.log(`Contact between ${entity.name} and ${result.other.name}`);
});
```

```javascript
entity.rigidbody.on('collisionstart', (result) => {
console.log(`Collision started between ${entity.name} and ${result.other.name}`);
});
```

```javascript
entity.rigidbody.on('collisionend', (other) => {
console.log(`${entity.name} stopped touching ${other.name}`);
});
```

```javascript
entity.rigidbody.on('triggerenter', (trigger) => {
console.log(`Entity ${entity.name} entered trigger volume ${trigger.name}`);
});
```

```javascript
entity.rigidbody.on('triggerleave', (trigger) => {
console.log(`Entity ${entity.name} exited trigger volume ${trigger.name}`);
});
```

### isActive()

Returns true if the rigid body is currently actively being simulated. I.e. Not 'sleeping'.

#### 반환

`boolean`: True if the body is active.

### activate()

Forcibly activate the rigid body simulation. Only affects rigid bodies of type {@link BODYTYPE_DYNAMIC}.

### enableSimulation()

Add a body to the simulation.

### disableSimulation()

Remove a body from the simulation.

### applyForce()

Apply a force to the body at a point. By default, the force is applied at the origin of the body. However, the force can be applied at an offset this point by specifying a world space vector from the body's origin to the point of application.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-component of the force in world space.
- `y`: `number` - Y-component of the force in world space.
- `z`: `number` - Z-component of the force in world space.
- `px` (선택사항): `number` - X-component of the relative point at which to apply the force in
- `py` (선택사항): `number` - Y-component of the relative point at which to apply the force in
- `pz` (선택사항): `number` - Z-component of the relative point at which to apply the force in
- `force`: `Vec3` - Vector representing the force in world space.
- `relativePoint` (선택사항): `Vec3` - Optional vector representing the relative point at which to
- `x`: `number|Vec3` - X-component of the force in world space or a vector representing
- `y` (선택사항): `number|Vec3` - Y-component of the force in world space or a vector representing
- `z` (선택사항): `number` - Z-component of the force in world space.
- `px` (선택사항): `number` - X-component of the relative point at which to apply the force in
- `py` (선택사항): `number` - Y-component of the relative point at which to apply the force in
- `pz` (선택사항): `number` - Z-component of the relative point at which to apply the force in

#### 반환

`void`: * @example

#### 예제

```javascript
// Apply an approximation of gravity at the body's center
this.entity.rigidbody.applyForce(0, -10, 0);
```

```javascript
// Apply an approximation of gravity at 1 unit down the world Z from the center of the body
this.entity.rigidbody.applyForce(0, -10, 0, 0, 0, 1);
```

```javascript
// Calculate a force vector pointing in the world space direction of the entity
const force = this.entity.forward.clone().mulScalar(100);

// Apply the force at the body's center
this.entity.rigidbody.applyForce(force);
```

```javascript
// Apply a force at some relative offset from the body's center
// Calculate a force vector pointing in the world space direction of the entity
const force = this.entity.forward.clone().mulScalar(100);

// Calculate the world space relative offset
const relativePoint = new pc.Vec3();
const childEntity = this.entity.findByName('Engine');
relativePoint.sub2(childEntity.getPosition(), this.entity.getPosition());

// Apply the force
this.entity.rigidbody.applyForce(force, relativePoint);
```

### applyTorque()

Apply torque (rotational force) to the body.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - The x-component of the torque force in world space.
- `y`: `number` - The y-component of the torque force in world space.
- `z`: `number` - The z-component of the torque force in world space.
- `torque`: `Vec3` - Vector representing the torque force in world space.
- `x`: `number|Vec3` - X-component of the torque force in world space or a vector
- `y` (선택사항): `number` - Y-component of the torque force in world space.
- `z` (선택사항): `number` - Z-component of the torque force in world space.

#### 반환

`void`: * @example

#### 예제

```javascript
entity.rigidbody.applyTorque(0, 10, 0);
```

```javascript
const torque = new pc.Vec3(0, 10, 0);
entity.rigidbody.applyTorque(torque);
```

### applyImpulse()

Apply an impulse (instantaneous change of velocity) to the body at a point.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-component of the impulse in world space.
- `y`: `number` - Y-component of the impulse in world space.
- `z`: `number` - Z-component of the impulse in world space.
- `px` (선택사항): `number` - X-component of the point at which to apply the impulse in the local
- `py` (선택사항): `number` - Y-component of the point at which to apply the impulse in the local
- `pz` (선택사항): `number` - Z-component of the point at which to apply the impulse in the local
- `impulse`: `Vec3` - Vector representing the impulse in world space.
- `relativePoint` (선택사항): `Vec3` - Optional vector representing the relative point at which to
- `x`: `number|Vec3` - X-component of the impulse in world space or a vector representing
- `y` (선택사항): `number|Vec3` - Y-component of the impulse in world space or a vector representing
- `z` (선택사항): `number` - Z-component of the impulse in world space.
- `px` (선택사항): `number` - X-component of the point at which to apply the impulse in the local
- `py` (선택사항): `number` - Y-component of the point at which to apply the impulse in the local
- `pz` (선택사항): `number` - Z-component of the point at which to apply the impulse in the local

#### 반환

`void`: * @example

#### 예제

```javascript
// Apply an impulse along the world space positive y-axis at the entity's position.
entity.rigidbody.applyImpulse(0, 10, 0);
```

```javascript
// Apply an impulse along the world space positive y-axis at 1 unit down the positive
// z-axis of the entity's local space.
entity.rigidbody.applyImpulse(0, 10, 0, 0, 0, 1);
```

```javascript
// Apply an impulse along the world space positive y-axis at the entity's position.
const impulse = new pc.Vec3(0, 10, 0);
entity.rigidbody.applyImpulse(impulse);
```

```javascript
// Apply an impulse along the world space positive y-axis at 1 unit down the positive
// z-axis of the entity's local space.
const impulse = new pc.Vec3(0, 10, 0);
const relativePoint = new pc.Vec3(0, 0, 1);
entity.rigidbody.applyImpulse(impulse, relativePoint);
```

### applyTorqueImpulse()

Apply a torque impulse (rotational force applied instantaneously) to the body.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-component of the torque impulse in world space.
- `y`: `number` - Y-component of the torque impulse in world space.
- `z`: `number` - Z-component of the torque impulse in world space.
- `torque`: `Vec3` - Vector representing the torque impulse in world space.
- `x`: `number|Vec3` - X-component of the torque impulse in world space or a vector
- `y` (선택사항): `number` - Y-component of the torque impulse in world space.
- `z` (선택사항): `number` - Z-component of the torque impulse in world space.

#### 반환

`void`: * @example

#### 예제

```javascript
entity.rigidbody.applyTorqueImpulse(0, 10, 0);
```

```javascript
const torque = new pc.Vec3(0, 10, 0);
entity.rigidbody.applyTorqueImpulse(torque);
```

### isStatic()

Returns true if the rigid body is of type {@link BODYTYPE_STATIC}.

#### 반환

`boolean`: True if static.

### isStaticOrKinematic()

Returns true if the rigid body is of type {@link BODYTYPE_STATIC} or {@link BODYTYPE_KINEMATIC}.

#### 반환

`boolean`: True if static or kinematic.

### isKinematic()

Returns true if the rigid body is of type {@link BODYTYPE_KINEMATIC}.

#### 반환

`boolean`: True if kinematic.

### _getEntityTransform()

Writes an entity transform into an Ammo.btTransform but ignoring scale.

#### 매개변수

- `transform`: `object` - The ammo transform to write the entity transform to.

### syncEntityToBody()

Set the rigid body transform to be the same as the Entity transform. This must be called after any Entity transformation functions (e.g. {@link Entity#setPosition}) are called in order to update the rigid body to match the Entity.

### _updateDynamic()

Sets an entity's transform to match that of the world transformation matrix of a dynamic rigid body's motion state.

### _updateKinematic()

Writes the entity's world transformation matrix into the motion state of a kinematic body.

### teleport()

Teleport an entity to a new world space position, optionally setting orientation. This function should only be called for rigid bodies that are dynamic.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

**오버로드 3:**

```

```

#### 매개변수

- `x`: `number` - X-coordinate of the new world space position.
- `y`: `number` - Y-coordinate of the new world space position.
- `z`: `number` - Z-coordinate of the new world space position.
- `rx` (선택사항): `number` - X-rotation of the world space Euler angles in degrees.
- `ry` (선택사항): `number` - Y-rotation of the world space Euler angles in degrees.
- `rz` (선택사항): `number` - Z-rotation of the world space Euler angles in degrees.
- `position`: `Vec3` - Vector holding the new world space position.
- `angles` (선택사항): `Vec3` - Vector holding the new world space Euler angles in degrees.
- `position`: `Vec3` - Vector holding the new world space position.
- `rotation` (선택사항): `Quat` - Quaternion holding the new world space rotation.
- `x`: `number|Vec3` - X-coordinate of the new world space position or a vector holding
- `y` (선택사항): `number|Quat|Vec3` - Y-coordinate of the new world space position or a
- `z` (선택사항): `number` - Z-coordinate of the new world space position.
- `rx` (선택사항): `number` - X-rotation of the new world space Euler angles in degrees.
- `ry` (선택사항): `number` - Y-rotation of the new world space Euler angles in degrees.
- `rz` (선택사항): `number` - Z-rotation of the new world space Euler angles in degrees.

#### 반환

`void`: * @example

#### 예제

```javascript
// Teleport the entity to the origin
entity.rigidbody.teleport(0, 0, 0);
```

```javascript
// Teleport the entity to world space coordinate [1, 2, 3] and reset orientation
entity.rigidbody.teleport(1, 2, 3, 0, 0, 0);
```

```javascript
// Teleport the entity to the origin
entity.rigidbody.teleport(pc.Vec3.ZERO);
```

```javascript
// Teleport the entity to world space coordinate [1, 2, 3] and reset orientation
const position = new pc.Vec3(1, 2, 3);
entity.rigidbody.teleport(position, pc.Vec3.ZERO);
```

```javascript
// Teleport the entity to the origin
entity.rigidbody.teleport(pc.Vec3.ZERO);
```

```javascript
// Teleport the entity to world space coordinate [1, 2, 3] and reset orientation
const position = new pc.Vec3(1, 2, 3);
entity.rigidbody.teleport(position, pc.Quat.IDENTITY);
```

## 정적 속성

### EVENT_CONTACT

### EVENT_COLLISIONSTART

Fired when two rigid bodies start touching. The handler is passed a {@link ContactResult} object containing details of the contact between the two rigid bodies.

### EVENT_COLLISIONEND

Fired when two rigid bodies stop touching. The handler is passed an {@link Entity} that represents the other rigid body involved in the collision.

### EVENT_TRIGGERENTER

Fired when a rigid body enters a trigger volume. The handler is passed an {@link Entity} representing the trigger volume that this rigid body entered.

### EVENT_TRIGGERLEAVE

Fired when a rigid body exits a trigger volume. The handler is passed an {@link Entity} representing the trigger volume that this rigid body exited.

