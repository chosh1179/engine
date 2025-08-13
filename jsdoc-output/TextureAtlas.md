# TextureAtlas

**카테고리:** Graphics

## 메서드

### 생성자

#### 예제

```javascript
const atlas = new pc.TextureAtlas();
atlas.frames = {
'0': {
// rect has u, v, width and height in pixels
rect: new pc.Vec4(0, 0, 256, 256),
// pivot has x, y values between 0-1 which define the point
// within the frame around which rotation and scale is calculated
pivot: new pc.Vec2(0.5, 0.5),
// border has left, bottom, right and top in pixels defining regions for 9-slicing
border: new pc.Vec4(5, 5, 5, 5)
},
'1': {
rect: new pc.Vec4(256, 0, 256, 256),
pivot: new pc.Vec2(0.5, 0.5),
border: new pc.Vec4(5, 5, 5, 5)
}
};
```

### setFrame()

#### 매개변수

- `key`: `string` - The key of the frame.
- `data`: `object` - The properties of the frame.
- `data.rect`: `Vec4` - The u, v, width, height properties of the frame in pixels.
- `data.pivot`: `Vec2` - The pivot of the frame - values are between 0-1.
- `data.border`: `Vec4` - The border of the frame for 9-slicing. Values are ordered as

#### 예제

```javascript
atlas.setFrame('1', {
rect: new pc.Vec4(0, 0, 128, 128),
pivot: new pc.Vec2(0.5, 0.5),
border: new pc.Vec4(5, 5, 5, 5)
});
```

### removeFrame()

Removes a frame from the texture atlas.

#### 매개변수

- `key`: `string` - The key of the frame.

#### 예제

```javascript
atlas.removeFrame('1');
```

### destroy()

Free up the underlying texture owned by the atlas.

