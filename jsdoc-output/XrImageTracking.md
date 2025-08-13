# XrImageTracking

**카테고리:** XR

## 속성

### _manager

**타입:** `XrManager`

## 메서드

### 생성자

#### 매개변수

- `manager`: `XrManager` - WebXR Manager.

#### 예제

```javascript
app.xr.imageTracking.on('error', (err) => {
console.error(err.message);
});
```

### add()

Add an image for image tracking. A width can also be provided to help the underlying system estimate the appropriate transformation. Modifying the tracked images list is only possible before an AR session is started.

#### 매개변수

- `image`: `HTMLCanvasElement|HTMLImageElement|SVGImageElement|HTMLVideoElement|Blob|ImageData|ImageBitmap` - * Image that is matching real world image as close as possible. Resolution of images should be
- `width`: `number` - Width (in meters) of image in the real world. Providing this value

#### 반환

`XrTrackedImage|null`: Tracked image object that will contain tracking information.

#### 예제

```javascript
// image of a book cover that has width of 20cm (0.2m)
app.xr.imageTracking.add(bookCoverImg, 0.2);
```

### remove()

Remove an image from image tracking.

#### 매개변수

- `trackedImage`: `XrTrackedImage` - Tracked image to be removed. Modifying the tracked

### prepareImages()

#### 매개변수

- `callback`: `Function` - Function to call when all images have been prepared as image

### update()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

## 정적 속성

### EVENT_ERROR

