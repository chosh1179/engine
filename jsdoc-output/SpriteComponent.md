# SpriteComponent

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `system`: `SpriteComponentSystem` - The ComponentSystem that
- `entity`: `Entity` - The Entity that this Component is

#### 예제

```javascript
entity.sprite.on('play', (clip) => {
console.log(`Animation clip ${clip.name} started playing.`);
});
```

```javascript
entity.sprite.on('pause', (clip) => {
console.log(`Animation clip ${clip.name} paused.`);
});
```

```javascript
entity.sprite.on('resume', (clip) => {
console.log(`Animation clip ${clip.name} resumed.`);
});
```

```javascript
entity.sprite.on('stop', (clip) => {
console.log(`Animation clip ${clip.name} stopped.`);
});
```

```javascript
entity.sprite.on('end', (clip) => {
console.log(`Animation clip ${clip.name} ended.`);
});
```

```javascript
entity.sprite.on('loop', (clip) => {
console.log(`Animation clip ${clip.name} looped.`);
});
```

### addClip()

Dictionary of sprite animation clips.

#### 매개변수

- `data`: `object` - Data for the new animation clip.
- `data.name` (선택사항): `string` - The name of the new animation clip.
- `data.fps` (선택사항): `number` - Frames per second for the animation clip.
- `data.loop` (선택사항): `boolean` - Whether to loop the animation clip.
- `data.spriteAsset` (선택사항): `number|Asset` - The asset id or

#### 반환

`SpriteAnimationClip`: The new clip that was added.

### removeClip()

Removes a clip by name.

#### 매개변수

- `name`: `string` - The name of the animation clip to remove.

### clip()

Get an animation clip by name.

#### 매개변수

- `name`: `string` - The name of the clip.

#### 반환

`SpriteAnimationClip`: The clip.

### play()

Plays a sprite animation clip by name. If the animation clip is already playing then this will do nothing.

#### 매개변수

- `name`: `string` - The name of the clip to play.

#### 반환

`SpriteAnimationClip`: The clip that started playing.

### pause()

Pauses the current animation clip.

### resume()

Resumes the current paused animation clip.

### stop()

Stops the current animation clip and resets it to the first frame.

## 정적 속성

### EVENT_PLAY

### EVENT_PAUSE

Fired when an animation clip is paused. The handler is passed the {@link SpriteAnimationClip} that was paused.

### EVENT_RESUME

Fired when an animation clip is resumed. The handler is passed the {@link SpriteAnimationClip} that was resumed.

### EVENT_STOP

Fired when an animation clip is stopped. The handler is passed the {@link SpriteAnimationClip} that was stopped.

### EVENT_END

Fired when an animation clip stops playing because it reached its end. The handler is passed the {@link SpriteAnimationClip} that ended.

### EVENT_LOOP

Fired when an animation clip reached the end of its current loop. The handler is passed the {@link SpriteAnimationClip} that looped.

