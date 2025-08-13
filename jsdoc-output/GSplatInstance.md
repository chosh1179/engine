# GSplatInstance

## 속성

### resource

**타입:** `GSplatResourceBase`

## 메서드

### 생성자

#### 매개변수

- `resource`: `GSplatResourceBase` - The splat instance.
- `options` (선택사항): `object` - Options for the instance.
- `options.material` (선택사항): `ShaderMaterial|null` - The material instance.
- `options.highQualitySH` (선택사항): `boolean` - Whether to use the high quality or the approximate spherical harmonic calculation. Only applies to SOGS data.

### configureMaterial()

#### 매개변수

- `value`: `ShaderMaterial` - The material instance.
- `material`: `ShaderMaterial` - The material to configure.
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.dither` (선택사항): `boolean` - Specify true to configure the material for dithered rendering (stochastic alpha).

### sort()

Sorts the GS vertices based on the given camera.

#### 매개변수

- `cameraNode`: `GraphNode` - The camera node used for sorting.

