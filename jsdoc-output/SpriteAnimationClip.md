# SpriteAnimationClip

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `component`: `SpriteComponent` - The sprite component managing this clip.
- `data`: `object` - Data for the new animation clip.
- `data.fps` (선택사항): `number` - Frames per second for the animation clip.
- `data.loop` (선택사항): `boolean` - Whether to loop the animation clip.
- `data.name` (선택사항): `string` - The name of the new animation clip.
- `data.spriteAsset` (선택사항): `number` - The id of the sprite asset that this clip will play.

#### 예제

```javascript
clip.on('play', () => {
console.log('Clip started playing');
});
```

```javascript
clip.on('pause', () => {
console.log('Clip paused');
});
```

```javascript
clip.on('resume', () => {
console.log('Clip resumed');
});
```

```javascript
clip.on('stop', () => {
console.log('Clip stopped');
});
```

```javascript
clip.on('end', () => {
console.log('Clip ended');
});
```

```javascript
clip.on('loop', () => {
console.log('Clip looped');
});
```

### if()

Gets the total duration of the animation in seconds.

### _update()

Gets the current sprite used to play the animation.

#### 매개변수

- `dt`: `number` - The delta time.

### play()

Plays the animation. If it's already playing then this does nothing.

### pause()

Pauses the animation.

### resume()

Resumes the paused animation.

### stop()

Stops the animation and resets the animation to the first frame.

## 정적 속성

### EVENT_PLAY

### EVENT_PAUSE

Fired when the clip is paused.

### EVENT_RESUME

Fired when the clip is resumed.

### EVENT_STOP

Fired when the clip is stopped.

### EVENT_END

Fired when the clip stops playing because it reached its end.

### EVENT_LOOP

Fired when the clip reached the end of its current loop.

