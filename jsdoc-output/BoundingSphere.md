# BoundingSphere

**카테고리:** Math

## 속성

### center

**타입:** `Vec3`

### radius

**타입:** `number`

The radius of the bounding sphere.

## 메서드

### 생성자

#### 매개변수

- `center` (선택사항): `Vec3` - The world space coordinate marking the center of the sphere. The
- `radius` (선택사항): `number` - The radius of the bounding sphere. Defaults to 0.5.

#### 예제

```javascript
// Create a new bounding sphere centered on the origin with a radius of 0.5
const sphere = new pc.BoundingSphere();
```

### intersectsRay()

Test if a ray intersects with the sphere.

#### 매개변수

- `ray`: `Ray` - Ray to test against (direction must be normalized).
- `point` (선택사항): `Vec3` - If there is an intersection, the intersection point will be copied

#### 반환

`boolean`: True if there is an intersection.

### intersectsBoundingSphere()

Test if a Bounding Sphere is overlapping, enveloping, or inside this Bounding Sphere.

#### 매개변수

- `sphere`: `BoundingSphere` - Bounding Sphere to test.

#### 반환

`boolean`: True if the Bounding Sphere is overlapping, enveloping, or inside this Bounding Sphere and false otherwise.

