# LightRenderData

## 속성

### clusteredLighting

**타입:** `BindGroup[]`

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device.
- `clusteredLighting`: `boolean` - True if the clustered lighting is enabled.

### clone()

Duplicates a light node but does not 'deep copy' the hierarchy.

#### 반환

`Light`: A cloned Light.

### updateKey()

Get conversion factor for luminance -> light specific light unit.

#### 매개변수

- `type`: `number` - The type of light.
- `outerAngle` (선택사항): `number` - The outer angle of a spot light.
- `innerAngle` (선택사항): `number` - The inner angle of a spot light.

#### 반환

`number`: The scaling factor to multiply with the luminance value.

### updateClusteredFlags()

Updates 32bit flags used by the clustered lighting. This only stores constant data. Note: this needs to match shader code in clusteredLight.js

### getClusteredFlags()

Adds per-frame dynamic data to the 32bit flags used by the clustered lighting.

