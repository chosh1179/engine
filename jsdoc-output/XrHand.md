# XrHand

**카테고리:** XR

## 속성

### _manager

**타입:** `string[][]`

### _inputSource

**타입:** `XrInputSource`

## 메서드

### 생성자

#### 매개변수

- `inputSource`: `XrInputSource` - Input Source that hand is related to.

#### 예제

```javascript
hand.on('tracking', () => {
console.log('Hand tracking is available');
});
```

```javascript
hand.on('trackinglost', () => {
console.log('Hand tracking is lost');
});
```

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

### _fingerIsClosed()

#### 매개변수

- `index`: `number` - Finger index.

#### 반환

`boolean`: True if finger is closed and false otherwise.

### getJointById()

Returns joint by its XRHand id.

#### 매개변수

- `id`: `string` - Id of a joint based on specs ID's in XRHand: https://immersive-web.github.io/webxr-hand-input/#skeleton-joints-section.

#### 반환

`XrJoint|null`: Joint or null if not available.

## 정적 속성

### EVENT_TRACKING

**타입:** `string[][]`

### EVENT_TRACKINGLOST

Fired when tracking is lost.

