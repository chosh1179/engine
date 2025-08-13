# SoundComponent

**카테고리:** Sound

## 메서드

### _updateSoundInstances()

#### 매개변수

- `property`: `string` - The name of the SoundInstance property to update.
- `value`: `string|number` - The value to set the property to.
- `isFactor`: `boolean` - True if the value is a factor of the slot property or false

#### 예제

```javascript
entity.sound.on('play', (slot, instance) => {
console.log(`Sound ${slot.name} started playing`);
});
```

```javascript
entity.sound.on('pause', (slot, instance) => {
console.log(`Sound ${slot.name} paused`);
});
```

```javascript
entity.sound.on('resume', (slot, instance) => {
console.log(`Sound ${slot.name} resumed`);
});
```

```javascript
entity.sound.on('stop', (slot, instance) => {
console.log(`Sound ${slot.name} stopped`);
});
```

```javascript
entity.sound.on('end', (slot, instance) => {
console.log(`Sound ${slot.name} ended`);
});
```

### addSlot()

Sets which algorithm to use to reduce the volume of the sound as it moves away from the listener. Can be: - {@link DISTANCE_LINEAR} - {@link DISTANCE_INVERSE} - {@link DISTANCE_EXPONENTIAL} Defaults to {@link DISTANCE_LINEAR}.

#### 매개변수

- `name`: `string` - The name of the slot.
- `options` (선택사항): `object` - Settings for the slot.
- `options.volume` (선택사항): `number` - The playback volume, between 0 and 1. Defaults to 1.
- `options.pitch` (선택사항): `number` - The relative pitch. Defaults to 1 (plays at normal pitch).
- `options.loop` (선택사항): `boolean` - If true, the sound will restart when it reaches the end.
- `options.startTime` (선택사항): `number` - The start time from which the sound will start playing.
- `options.duration` (선택사항): `number` - The duration of the sound that the slot will play
- `options.overlap` (선택사항): `boolean` - If true, then sounds played from slot will be played
- `options.autoPlay` (선택사항): `boolean` - If true, the slot will start playing as soon as its
- `options.asset` (선택사항): `number` - The asset id of the audio asset that is going to be played

#### 반환

`SoundSlot|null`: The new slot or null if the slot already exists.

#### 예제

```javascript
// get an asset by id
const asset = app.assets.get(10);
// add a slot
this.entity.sound.addSlot('beep', {
asset: asset
});
// play
this.entity.sound.play('beep');
```

### removeSlot()

Removes the {@link SoundSlot} with the specified name.

#### 매개변수

- `name`: `string` - The name of the slot.

#### 예제

```javascript
// remove a slot called 'beep'
this.entity.sound.removeSlot('beep');
```

### slot()

Returns the slot with the specified name.

#### 매개변수

- `name`: `string` - The name of the slot.

#### 반환

`SoundSlot|undefined`: The slot.

#### 예제

```javascript
// get a slot and set its volume
this.entity.sound.slot('beep').volume = 0.5;
```

### _getSlotProperty()

Return a property from the slot with the specified name.

#### 매개변수

- `name`: `string` - The name of the {@link SoundSlot} to look for.
- `property`: `string` - The name of the property to look for.

#### 반환

`*`: The value from the looked property inside the slot with specified name. May be

### isPlaying()

Returns true if the slot with the specified name is currently playing.

#### 매개변수

- `name`: `string` - The name of the {@link SoundSlot} to look for.

#### 반환

`boolean`: True if the slot with the specified name exists and is currently playing.

### isLoaded()

Returns true if the asset of the slot with the specified name is loaded..

#### 매개변수

- `name`: `string` - The name of the {@link SoundSlot} to look for.

#### 반환

`boolean`: True if the slot with the specified name exists and its asset is loaded.

### isPaused()

Returns true if the slot with the specified name is currently paused.

#### 매개변수

- `name`: `string` - The name of the {@link SoundSlot} to look for.

#### 반환

`boolean`: True if the slot with the specified name exists and is currently paused.

### isStopped()

Returns true if the slot with the specified name is currently stopped.

#### 매개변수

- `name`: `string` - The name of the {@link SoundSlot} to look for.

#### 반환

`boolean`: True if the slot with the specified name exists and is currently stopped.

### play()

Begins playing the sound slot with the specified name. The slot will restart playing if it is already playing unless the overlap field is true in which case a new sound will be created and played.

#### 매개변수

- `name`: `string` - The name of the {@link SoundSlot} to play.

#### 반환

`SoundInstance|null`: The sound instance that will be played. Returns null if the

#### 예제

```javascript
// get asset by id
const asset = app.assets.get(10);
// create a slot and play it
this.entity.sound.addSlot('beep', {
asset: asset
});
this.entity.sound.play('beep');
```

### pause()

Pauses playback of the slot with the specified name. If the name is undefined then all slots currently played will be paused. The slots can be resumed by calling {@link SoundComponent#resume}.

#### 매개변수

- `name` (선택사항): `string` - The name of the slot to pause. Leave undefined to pause everything.

#### 예제

```javascript
// pause all sounds
this.entity.sound.pause();
// pause a specific sound
this.entity.sound.pause('beep');
```

### resume()

Resumes playback of the sound slot with the specified name if it's paused. If no name is specified all slots will be resumed.

#### 매개변수

- `name` (선택사항): `string` - The name of the slot to resume. Leave undefined to resume everything.

#### 예제

```javascript
// resume all sounds
this.entity.sound.resume();
// resume a specific sound
this.entity.sound.resume('beep');
```

### stop()

Stops playback of the sound slot with the specified name if it's paused. If no name is specified all slots will be stopped.

#### 매개변수

- `name` (선택사항): `string` - The name of the slot to stop. Leave undefined to stop everything.

#### 예제

```javascript
// stop all sounds
this.entity.sound.stop();
// stop a specific sound
this.entity.sound.stop('beep');
```

## 정적 속성

### EVENT_PLAY

### EVENT_PAUSE

Fired when a sound instance is paused. The handler is passed the {@link SoundSlot} and the {@link SoundInstance} that was paused.

### EVENT_RESUME

Fired when a sound instance is resumed. The handler is passed the {@link SoundSlot} and the {@link SoundInstance} that was resumed.

### EVENT_STOP

Fired when a sound instance is stopped. The handler is passed the {@link SoundSlot} and the {@link SoundInstance} that was stopped.

### EVENT_END

Fired when a sound instance stops playing because it reached its end. The handler is passed the {@link SoundSlot} and the {@link SoundInstance} that ended.

