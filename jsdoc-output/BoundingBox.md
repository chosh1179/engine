# BoundingBox

**카테고리:** Math

## 메서드

### 생성자

#### 매개변수

- `center` (선택사항): `Vec3` - Center of box. The constructor takes a reference of this parameter.
- `halfExtents` (선택사항): `Vec3` - Half the distance across the box in each axis. The constructor

### add()

Combines two bounding boxes into one, enclosing both.

#### 매개변수

- `other`: `BoundingBox` - Bounding box to add.

### copy()

Copies the contents of a source AABB.

#### 매개변수

- `src`: `BoundingBox` - The AABB to copy from.

### clone()

Returns a clone of the AABB.

#### 반환

`BoundingBox`: A duplicate AABB.

### intersects()

Test whether two axis-aligned bounding boxes intersect.

#### 매개변수

- `other`: `BoundingBox` - Bounding box to test against.

#### 반환

`boolean`: True if there is an intersection.

### intersectsRay()

Test if a ray intersects with the AABB.

#### 매개변수

- `ray`: `Ray` - Ray to test against (direction must be normalized).
- `point` (선택사항): `Vec3` - If there is an intersection, the intersection point will be copied

#### 반환

`boolean`: True if there is an intersection.

### setMinMax()

Sets the minimum and maximum corner of the AABB. Using this function is faster than assigning min and max separately.

#### 매개변수

- `min`: `Vec3` - The minimum corner of the AABB.
- `max`: `Vec3` - The maximum corner of the AABB.

### getMin()

Return the minimum corner of the AABB.

#### 반환

`Vec3`: Minimum corner.

### getMax()

Return the maximum corner of the AABB.

#### 반환

`Vec3`: Maximum corner.

### containsPoint()

Test if a point is inside a AABB.

#### 매개변수

- `point`: `Vec3` - Point to test.

#### 반환

`boolean`: True if the point is inside the AABB and false otherwise.

### setFromTransformedAabb()

Set an AABB to enclose the specified AABB if it were to be transformed by the specified 4x4 matrix.

#### 매개변수

- `aabb`: `BoundingBox` - Box to transform and enclose.
- `m`: `Mat4` - Transformation matrix to apply to source AABB.
- `ignoreScale`: `boolean` - If true is specified, a scale from the matrix is ignored. Defaults to false.

### compute()

Compute the min and max bounding values to encapsulate all specified vertices.

#### 매개변수

- `vertices`: `number[]|Float32Array` - The vertices used to compute the new size for the
- `min`: `Vec3` - Stored computed min value.
- `max`: `Vec3` - Stored computed max value.
- `numVerts` (선택사항): `number` - Number of vertices to use from the beginning of vertices array.
- `vertices`: `number[]|Float32Array` - The vertices used to compute the new size for the
- `numVerts` (선택사항): `number` - Number of vertices to use from the beginning of vertices array.

### intersectsBoundingSphere()

Test if a Bounding Sphere is overlapping, enveloping, or inside this AABB.

#### 매개변수

- `sphere`: `BoundingSphere` - Bounding Sphere to test.

#### 반환

`boolean`: True if the Bounding Sphere is overlapping, enveloping, or inside the

