# XrTrackedImage

**카테고리:** XR

The tracked image interface that is created by the Image Tracking system and is provided as a list from {@link XrImageTracking#images}. It contains information about the tracking state as well as the position and rotation of the tracked image.

## 속성

### _image

**타입:** `HTMLCanvasElement|HTMLImageElement|SVGImageElement|HTMLVideoElement|Blob|ImageData|ImageBitmap`

The tracked image interface that is created by the Image Tracking system and is provided as a list from {@link XrImageTracking#images}. It contains information about the tracking state as well as the position and rotation of the tracked image.

### _width

**타입:** `number`

## 메서드

### 생성자

The tracked image interface that is created by the Image Tracking system and is provided as a list from {@link XrImageTracking#images}. It contains information about the tracking state as well as the position and rotation of the tracked image.

#### 매개변수

- `image`: `HTMLCanvasElement|HTMLImageElement|SVGImageElement|HTMLVideoElement|Blob|ImageData|ImageBitmap` - Image
- `width`: `number` - Width (in meters) of image in real world. Providing this value as

#### 예제

```javascript
trackedImage.on('tracked', () => {
console.log('Image is now tracked');
});
```

```javascript
trackedImage.on('untracked', () => {
console.log('Image is no longer tracked');
});
```

### prepare()

Image that is used for tracking.

#### 반환

`Promise<ImageBitmap>`: Promise that resolves to an image bitmap.

### destroy()

Destroys the tracked image.

### getPosition()

Get the world position of the tracked image.

#### 반환

`Vec3`: Position in world space.

#### 예제

```javascript
// update entity position to match tracked image position
entity.setPosition(trackedImage.getPosition());
```

### getRotation()

Get the world rotation of the tracked image.

#### 반환

`Quat`: Rotation in world space.

#### 예제

```javascript
// update entity rotation to match tracked image rotation
entity.setRotation(trackedImage.getRotation());
```

## 정적 속성

### EVENT_TRACKED

The tracked image interface that is created by the Image Tracking system and is provided as a list from {@link XrImageTracking#images}. It contains information about the tracking state as well as the position and rotation of the tracked image.

### EVENT_UNTRACKED

Fired when image is no longer actively tracked.

