# XrAnchor

**카테고리:** XR

## 메서드

### 생성자

#### 매개변수

- `err`: `Error|null` - The Error object if failed to persist an anchor or null.
- `uuid`: `string|null` - Unique string that can be used to restore an {@link XrAnchor} in
- `err`: `Error|null` - The Error object if failed to forget an {@link XrAnchor} or null if
- `anchors`: `XrAnchors` - Anchor manager.
- `xrAnchor`: `object` - Native XRAnchor object that is provided by WebXR API.
- `uuid`: `string|null` - ID string associated with a persistent anchor.

#### 반환

`void`: */

#### 예제

```javascript
// once anchor is destroyed
anchor.once('destroy', () => {
// destroy its related entity
entity.destroy();
});
```

```javascript
anchor.on('change', () => {
// anchor has been updated
entity.setPosition(anchor.getPosition());
entity.setRotation(anchor.getRotation());
});
```

```javascript
anchor.on('persist', (uuid) => {
// anchor has been persisted
});
```

```javascript
anchor.on('forget', () => {
// anchor has been forgotten
});
```

### destroy()

Destroy an anchor.

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

### getPosition()

Get the world space position of an anchor.

#### 반환

`Vec3`: The world space position of an anchor.

### getRotation()

Get the world space rotation of an anchor.

#### 반환

`Quat`: The world space rotation of an anchor.

### persist()

Persists the anchor between WebXR sessions by generating a universally unique identifier (UUID) for the anchor. This UUID can be used later to restore the anchor from the underlying system. Note that the underlying system may have a limit on the number of anchors that can be persisted per origin.

#### 매개변수

- `callback` (선택사항): `XrAnchorPersistCallback` - Optional callback function to be called when

#### 예제

```javascript
// Persist the anchor and log the UUID or error
anchor.persist((err, uuid) => {
if (err) {
console.error('Failed to persist anchor:', err);
} else {
console.log('Anchor persisted with UUID:', uuid);
}
});
```

### forget()

Removes the persistent UUID of an anchor from the underlying system. This effectively makes the anchor non-persistent, so it will not be restored in future WebXR sessions.

#### 매개변수

- `callback` (선택사항): `XrAnchorForgetCallback` - Optional callback function to be called when

#### 예제

```javascript
// Forget the anchor and log the result or error
anchor.forget((err) => {
if (err) {
console.error('Failed to forget anchor:', err);
} else {
console.log('Anchor has been forgotten');
}
});
```

## 정적 속성

### EVENT_DESTROY

### EVENT_CHANGE

Fired when an anchor's position and/or rotation is changed.

### EVENT_PERSIST

Fired when an anchor has has been persisted. The handler is passed the UUID string that can be used to restore this anchor.

### EVENT_FORGET

Fired when an anchor has been forgotten.

