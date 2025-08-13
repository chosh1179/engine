# SoundSlot

**카테고리:** Sound

## 속성

### name

**타입:** `string`

## 메서드

### 생성자

#### 매개변수

- `component`: `SoundComponent` - The Component that created this slot.
- `name` (선택사항): `string` - The name of the slot. Defaults to 'Untitled'.
- `options` (선택사항): `object` - Settings for the slot.
- `options.volume` (선택사항): `number` - The playback volume, between 0 and 1.
- `options.pitch` (선택사항): `number` - The relative pitch, default of 1, plays at normal pitch.
- `options.loop` (선택사항): `boolean` - If true, the sound will restart when it reaches the end.
- `options.startTime` (선택사항): `number` - The start time from which the sound will start
- `options.duration` (선택사항): `number` - The duration of the sound that the slot will play
- `options.overlap` (선택사항): `boolean` - If true, then sounds played from slot will be played
- `options.autoPlay` (선택사항): `boolean` - If true, the slot will start playing as soon as its
- `options.asset` (선택사항): `number` - The asset id of the audio asset that is going to be played

#### 예제

```javascript
slot.on('play', (instance) => {
console.log('Sound instance started playing');
});
```

```javascript
slot.on('pause', (instance) => {
console.log('Sound instance paused');
});
```

```javascript
slot.on('resume', (instance) => {
console.log('Sound instance resumed');
});
```

```javascript
slot.on('stop', (instance) => {
console.log('Sound instance stopped');
});
```

```javascript
slot.on('end', (instance) => {
console.log('Sound instance playback ended');
});
```

```javascript
slot.on('load', (sound) => {
console.log('Sound resource loaded');
});
```

### play()

Plays a sound. If {@link overlap} is true the new sound instance will be played independently of any other instances already playing. Otherwise existing sound instances will stop before playing the new sound.

#### 반환

`SoundInstance`: The new sound instance.

### pause()

Pauses all sound instances. To continue playback call {@link resume}.

#### 반환

`boolean`: True if the sound instances paused successfully, false otherwise.

### resume()

Resumes playback of all paused sound instances.

#### 반환

`boolean`: True if any instances were resumed.

### stop()

Stops playback of all sound instances.

#### 반환

`boolean`: True if any instances were stopped.

### load()

Loads the asset assigned to this slot.

### setExternalNodes()

Connect external Web Audio API nodes. Any sound played by this slot will automatically attach the specified nodes to the source that plays the sound. You need to pass the first node of the node graph that you created externally and the last node of that graph. The first node will be connected to the audio source and the last node will be connected to the destination of the AudioContext (e.g. speakers).

#### 매개변수

- `firstNode`: `AudioNode` - The first node that will be connected to the audio source of
- `lastNode` (선택사항): `AudioNode` - The last node that will be connected to the destination of

#### 예제

```javascript
const context = app.systems.sound.context;
const analyzer = context.createAnalyzer();
const distortion = context.createWaveShaper();
const filter = context.createBiquadFilter();
analyzer.connect(distortion);
distortion.connect(filter);
slot.setExternalNodes(analyzer, filter);
```

### clearExternalNodes()

Clears any external nodes set by {@link setExternalNodes}.

### getExternalNodes()

Gets an array that contains the two external nodes set by {@link setExternalNodes}.

#### 반환

`AudioNode[]`: An array of 2 elements that contains the first and last nodes set by

### _hasAsset()

Reports whether an asset is set on this slot.

#### 반환

`boolean`: Returns true if the slot has an asset assigned.

### _createInstance()

Creates a new {@link SoundInstance} with the properties of the slot.

#### 반환

`SoundInstance`: The new instance.

## 정적 속성

### EVENT_PLAY

### EVENT_PAUSE

Fired when a {@link SoundInstance} is paused on a slot. The handler is passed the sound instance that is paused.

### EVENT_RESUME

Fired when a {@link SoundInstance} is resumed on a slot. The handler is passed the sound instance that is resumed.

### EVENT_STOP

Fired when a {@link SoundInstance} is stopped on a slot. The handler is passed the sound instance that is stopped.

### EVENT_END

Fired when a sound instance stops playing because it reached its end. The handler is passed the {@link SoundInstance} that ended.

### EVENT_LOAD

Fired when the sound {@link Asset} assigned to the slot is loaded. The handler is passed the loaded {@link Sound} resource.

