# SoundInstance

**카테고리:** Sound

## 메서드

### 생성자

#### 매개변수

- `time`: `number` - The time.
- `duration`: `number` - The duration.
- `manager`: `SoundManager` - The sound manager.
- `sound`: `Sound` - The sound to play.
- `options`: `object` - Options for the instance.
- `options.volume` (선택사항): `number` - The playback volume, between 0 and 1. Defaults to 1.
- `options.pitch` (선택사항): `number` - The relative pitch. Defaults to 1 (plays at normal pitch).
- `options.loop` (선택사항): `boolean` - Whether the sound should loop when it reaches the end or
- `options.startTime` (선택사항): `number` - The time from which the playback will start in
- `options.duration` (선택사항): `number` - The total time after the startTime in seconds when
- `options.onPlay` (선택사항): `Function` - Function called when the instance starts playing.
- `options.onPause` (선택사항): `Function` - Function called when the instance is paused.
- `options.onResume` (선택사항): `Function` - Function called when the instance is resumed.
- `options.onStop` (선택사항): `Function` - Function called when the instance is stopped.
- `options.onEnd` (선택사항): `Function` - Function called when the instance ends.

#### 반환

`number`: The time % duration.

#### 예제

```javascript
instance.on('play', () => {
console.log('Instance started playing');
});
```

```javascript
instance.on('pause', () => {
console.log('Instance paused');
});
```

```javascript
instance.on('resume', () => {
console.log('Instance resumed');
});
```

```javascript
instance.on('stop', () => {
console.log('Instance stopped');
});
```

```javascript
instance.on('end', () => {
console.log('Instance ended');
});
```

### _onPlay()

### _onManagerVolumeChange()

Handle the manager's 'volumechange' event.

### _onManagerSuspend()

Handle the manager's 'suspend' event.

### _onManagerResume()

Handle the manager's 'resume' event.

### _initializeNodes()

Creates internal audio nodes and connects them.

### play()

Attempt to begin playback the sound. If the AudioContext is suspended, the audio will only start once it's resumed. If the sound is already playing, this will restart the sound.

#### 반환

`boolean`: True if the sound was started immediately.

### _playAudioImmediate()

Immediately play the sound. This method assumes the AudioContext is ready (not suspended or locked).

### pause()

Pauses playback of sound. Call resume() to resume playback from the same position.

#### 반환

`boolean`: Returns true if the sound was paused.

### resume()

Resumes playback of the sound. Playback resumes at the point that the audio was paused.

#### 반환

`boolean`: Returns true if the sound was resumed.

### stop()

Stops playback of sound. Calling play() again will restart playback from the beginning of the sound.

#### 반환

`boolean`: Returns true if the sound was stopped.

### setExternalNodes()

Connects external Web Audio API nodes. You need to pass the first node of the node graph that you created externally and the last node of that graph. The first node will be connected to the audio source and the last node will be connected to the destination of the AudioContext (e.g. speakers). Requires Web Audio API support.

#### 매개변수

- `firstNode`: `AudioNode` - The first node that will be connected to the audio source of sound instances.
- `lastNode` (선택사항): `AudioNode` - The last node that will be connected to the destination of the AudioContext.

#### 예제

```javascript
const context = app.systems.sound.context;
const analyzer = context.createAnalyzer();
const distortion = context.createWaveShaper();
const filter = context.createBiquadFilter();
analyzer.connect(distortion);
distortion.connect(filter);
instance.setExternalNodes(analyzer, filter);
```

### clearExternalNodes()

Clears any external nodes set by {@link SoundInstance#setExternalNodes}.

### getExternalNodes()

Gets any external nodes set by {@link SoundInstance#setExternalNodes}.

#### 반환

`AudioNode[]`: Returns an array that contains the two nodes set by

### _createSource()

Creates the source for the instance.

#### 반환

`AudioBufferSourceNode|null`: Returns the created source or null if the sound

### _updateCurrentTime()

Sets the current time taking into account the time the instance started playing, the current pitch and the current time offset.

### _onManagerDestroy()

Handle the manager's 'destroy' event.

## 정적 속성

### EVENT_PLAY

### EVENT_PAUSE

Fired when the instance is paused.

### EVENT_RESUME

Fired when the instance is resumed.

### EVENT_STOP

Fired when the instance is stopped.

### EVENT_END

Fired when the sound currently played by the instance ends.

