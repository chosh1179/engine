# XrJoint

**카테고리:** XR

## 속성

### _index

**타입:** `number`

### _id

**타입:** `XRHandJoint`

### _hand

**타입:** `XrHand`

### _finger

**타입:** `XrFinger|null`

### _wrist

**타입:** `boolean`

### _tip

**타입:** `boolean`

## 메서드

### 생성자

#### 매개변수

- `index`: `number` - Index of a joint within a finger.
- `id`: `XRHandJoint` - Id of a joint based on WebXR Hand Input Specs.
- `hand`: `XrHand` - Hand that joint relates to.
- `finger`: `XrFinger|null` - Finger that joint is related to. Can be null in the case of

### update()

#### 매개변수

- `pose`: `XRJointPose` - XRJointPose of this joint.

### getPosition()

Get the world space position of a joint.

#### 반환

`Vec3`: The world space position of a joint.

### getRotation()

Get the world space rotation of a joint.

#### 반환

`Quat`: The world space rotation of a joint.

