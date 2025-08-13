# Pose

**카테고리:** Input

Represents a pose in 3D space, including position and rotation.

## 메서드

### 생성자

Represents a pose in 3D space, including position and rotation.

#### 매개변수

- `position` (선택사항): `Vec3` - The position of the pose.
- `angles` (선택사항): `Vec3` - The angles of the pose in degrees.
- `distance` (선택사항): `number` - The focus distance from the position to the pose.

### copy()

Copies the position and rotation from another pose.

#### 매개변수

- `other`: `Pose` - The pose to copy from.

#### 반환

`Pose`: The updated Pose instance.

### clone()

Creates a clone of this pose.

#### 반환

`Pose`: A new Pose instance with the same position, angles, and distance.

### equalsApprox()

Checks if this pose is approximately equal to another pose within a given epsilon.

#### 매개변수

- `other`: `Pose` - The pose to compare with.
- `epsilon` (선택사항): `number` - The tolerance for comparison.

#### 반환

`boolean`: True if the poses are approximately equal, false otherwise.

### lerp()

Lerps between two poses based on the given alpha values.

#### 매개변수

- `lhs`: `Pose` - The left-hand side pose.
- `rhs`: `Pose` - The right-hand side pose.
- `alpha1`: `number` - The alpha value for position interpolation.
- `alpha2` (선택사항): `number` - The alpha value for angles interpolation.
- `alpha3` (선택사항): `number` - The alpha value for distance interpolation.

#### 반환

`Pose`: The updated Pose instance.

### move()

Moves the pose by the given vector.

#### 매개변수

- `offset`: `Vec3` - The vector to move by.

#### 반환

`Pose`: The updated Pose instance.

### rotate()

Rotates the pose by the given angles in degrees.

#### 매개변수

- `euler`: `Vec3` - The angles to rotate by.

#### 반환

`Pose`: The updated Pose instance.

### set()

Sets the position and rotation of the pose.

#### 매개변수

- `position`: `Vec3` - The new position.
- `angles`: `Vec3` - The new angles in degrees.
- `distance`: `number` - The new focus distance.

#### 반환

`Pose`: The updated Pose instance.

### look()

Sets the pose to look in the direction of the given vector.

#### 매개변수

- `from`: `Vec3` - The point from which to look.
- `to`: `Vec3` - The point to look at.

#### 반환

`Pose`: The updated Pose instance.

### getFocus()

Gets the focus point of the pose, which is the position plus the forward vector scaled by the distance.

#### 매개변수

- `out` (선택사항): `Vec3` - The output vector to store the focus point.

#### 반환

`Vec3`: The focus point of the pose.

