# OrientedBox

**카테고리:** Math

Oriented Box.

## 속성

### _modelTransform

**타입:** `Vec3`

Oriented Box.

### _worldTransform

**타입:** `Mat4`

### _aabb

**타입:** `BoundingBox`

## 메서드

### 생성자

Oriented Box.

#### 매개변수

- `worldTransform` (선택사항): `Mat4` - Transform that has the orientation and position of the box.
- `halfExtents` (선택사항): `Vec3` - Half the distance across the box in each local axis. Defaults

### intersectsRay()

Sets the world transform of the OBB.

#### 매개변수

- `ray`: `Ray` - Ray to test against (direction must be normalized).
- `point` (선택사항): `Vec3` - If there is an intersection, the intersection point will be copied

#### 반환

`boolean`: True if there is an intersection.

### containsPoint()

Test if a point is inside a OBB.

#### 매개변수

- `point`: `Vec3` - Point to test.

#### 반환

`boolean`: True if the point is inside the OBB and false otherwise.

### intersectsBoundingSphere()

Test if a Bounding Sphere is overlapping, enveloping, or inside this OBB.

#### 매개변수

- `sphere`: `BoundingSphere` - Bounding Sphere to test.

#### 반환

`boolean`: True if the Bounding Sphere is overlapping, enveloping or inside this OBB

