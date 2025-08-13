# Tri

**카테고리:** Math

## 메서드

### 생성자

#### 매개변수

- `v0` (선택사항): `Vec3` - The first 3-dimensional vector.
- `v1` (선택사항): `Vec3` - The second 3-dimensional vector.
- `v2` (선택사항): `Vec3` - The third 3-dimensional vector.

#### 예제

```javascript
const v0 = new pc.Vec3(1, 0, 0);
const v1 = new pc.Vec3(0, 1, 0);
const v2 = new pc.Vec3(2, 2, 1);
const t = new pc.Tri(v0, v1, v2);
```

### set()

Sets the specified triangle to the supplied 3-dimensional vectors.

#### 매개변수

- `v0`: `Vec3` - The value set on the first 3-dimensional vector of the triangle.
- `v1`: `Vec3` - The value set on the second 3-dimensional vector of the triangle.
- `v2`: `Vec3` - The value set on the third 3-dimensional vector of the triangle.

#### 반환

`Tri`: Self for chaining

#### 예제

```javascript
const t = new pc.Tri(pc.Vec3.UP, pc.Vec3.RIGHT, pc.Vec3.BACK);
const v0 = new pc.Vec3(1, 0, 0);
const v1 = new pc.Vec3(0, 1, 0);
const v2 = new pc.Vec3(2, 2, 1);
t.set(v0, v1, v2);

// Outputs [[1, 0, 0], [0, 1, 0], [2, 2, 1]]
console.log("The result of the triangle set is: " + t.toString());
```

### intersectsRay()

Test if a ray intersects with the triangle.

#### 매개변수

- `ray`: `Ray` - Ray to test against (direction must be normalized).
- `point` (선택사항): `Vec3` - If there is an intersection, the intersection point will be copied

#### 반환

`boolean`: True if there is an intersection.

### toString()

Converts the specified triangle to string form.

#### 반환

`string`: The triangle in string form.

#### 예제

```javascript
const t = new pc.Tri(pc.Vec3.UP, pc.Vec3.RIGHT, pc.Vec3.BACK);
// Outputs [[0, 1, 0], [1, 0, 0], [0, 0, 1]]
console.log(t.toString());
```

