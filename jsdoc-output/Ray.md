# Ray

**카테고리:** Math

An infinite ray.

## 메서드

### 생성자

An infinite ray.

#### 매개변수

- `origin` (선택사항): `Vec3` - The starting point of the ray. The constructor copies
- `direction` (선택사항): `Vec3` - The direction of the ray. The constructor copies

#### 예제

```javascript
// Create a new ray starting at the position of this entity and pointing down
// the entity's negative Z axis
const ray = new pc.Ray(this.entity.getPosition(), this.entity.forward);
```

### set()

Sets origin and direction to the supplied vector values.

#### 매개변수

- `origin`: `Vec3` - The starting point of the ray.
- `direction`: `Vec3` - The direction of the ray.

#### 반환

`Ray`: Self for chaining.

### copy()

Copies the contents of a source Ray.

#### 매개변수

- `src`: `Ray` - The Ray to copy from.

#### 반환

`Ray`: Self for chaining.

### clone()

Returns a clone of the Ray.

#### 반환

`this`: A duplicate Ray.

