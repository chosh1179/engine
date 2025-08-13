# Plane

**카테고리:** Math

## 속성

### distance

**타입:** `Vec3`

## 메서드

### 생성자

#### 매개변수

- `normal` (선택사항): `Vec3` - Normal of the plane. The constructor copies this parameter. Defaults
- `distance` (선택사항): `number` - The distance from the plane to the origin, along its normal.

### clone()

Returns a clone of the specified plane.

#### 반환

`this`: A duplicate plane.

### copy()

Copies the contents of a source plane to a destination plane.

#### 매개변수

- `src`: `Plane` - A source plane to copy to the destination plane.

#### 반환

`Plane`: Self for chaining.

### intersectsLine()

Test if the plane intersects between two points.

#### 매개변수

- `start`: `Vec3` - Start position of line.
- `end`: `Vec3` - End position of line.
- `point` (선택사항): `Vec3` - If there is an intersection, the intersection point will be copied

#### 반환

`boolean`: True if there is an intersection.

### intersectsRay()

Test if a ray intersects with the infinite plane.

#### 매개변수

- `ray`: `Ray` - Ray to test against (direction must be normalized).
- `point` (선택사항): `Vec3` - If there is an intersection, the intersection point will be copied

#### 반환

`boolean`: True if there is an intersection.

### normalize()

Normalize the plane.

#### 반환

`Plane`: Self for chaining.

### set()

Sets the plane based on a normal and a distance from the origin.

#### 매개변수

- `nx`: `number` - The x-component of the normal.
- `ny`: `number` - The y-component of the normal.
- `nz`: `number` - The z-component of the normal.
- `d`: `number` - The distance from the origin.

#### 반환

`Plane`: Self for chaining.

### setFromPointNormal()

Sets the plane based on a specified normal and a point on the plane.

#### 매개변수

- `point`: `Vec3` - The point on the plane.
- `normal`: `Vec3` - The normal of the plane.

#### 반환

`Plane`: Self for chaining.

