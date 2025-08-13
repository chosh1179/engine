# SoundInstance3d

**카테고리:** Sound

## 메서드

### 생성자

#### 매개변수

- `manager`: `SoundManager` - The sound manager.
- `sound`: `Sound` - The sound to play.
- `options`: `object` - Options for the instance.
- `options.volume` (선택사항): `number` - The playback volume, between 0 and 1. Defaults to 1.
- `options.pitch` (선택사항): `number` - The relative pitch. Defaults to 1 (plays at normal pitch).
- `options.loop` (선택사항): `boolean` - Whether the sound should loop when it reaches the end or
- `options.startTime` (선택사항): `number` - The time from which the playback will start. Default
- `options.duration` (선택사항): `number` - The total time after the startTime when playback will
- `options.position` (선택사항): `Vec3` - The position of the sound in 3D space.
- `options.distanceModel` (선택사항): `string` - Determines which algorithm to use to reduce the
- `options.refDistance` (선택사항): `number` - The reference distance for reducing volume as the
- `options.maxDistance` (선택사항): `number` - The maximum distance from the listener at which
- `options.rollOffFactor` (선택사항): `number` - The factor used in the falloff equation. Defaults

### _initializeNodes()

Allocate Web Audio resources for this instance.

