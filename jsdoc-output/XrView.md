# XrView

**카테고리:** XR

## 속성

### _manager

**타입:** `XrManager`

### _xrView

**타입:** `XRView`

## 메서드

### 생성자

#### 매개변수

- `manager`: `XrManager` - WebXR Manager.
- `xrView`: `XRView` - XRView object that is created by WebXR API.
- `viewsCount`: `number` - Number of views available for the session.

#### 예제

```javascript
view.on('depth:resize', () => {
material.setParameter('matrix_depth_uv', view.depthUvMatrix);
});
```

### update()

Texture associated with this view's camera color. Equals to null if camera color is not available or is not supported.

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.
- `xrView`: `XRView` - XRView from WebXR API.

#### 예제

```javascript
// GPU path, attaching texture to material
material.setParameter('texture_depthSensingMap', view.textureDepth);
material.setParameter('matrix_depth_uv', view.depthUvMatrix.data);
material.setParameter('depth_to_meters', view.depthValueToMeters);
```

```javascript
// GLSL shader to unpack depth texture
// when depth information is provided in form of LA8
varying vec2 vUv0;

uniform sampler2D texture_depthSensingMap;
uniform mat4 matrix_depth_uv;
uniform float depth_to_meters;

void main(void) {
// transform UVs using depth matrix
vec2 texCoord = (matrix_depth_uv * vec4(vUv0.xy, 0.0, 1.0)).xy;

// get luminance alpha components from depth texture
vec2 packedDepth = texture2D(texture_depthSensingMap, texCoord).ra;

// unpack into single value in millimeters
float depth = dot(packedDepth, vec2(255.0, 256.0 * 255.0)) * depth_to_meters; // m

// normalize: 0m to 8m distance
depth = min(depth / 8.0, 1.0); // 0..1 = 0m..8m

// paint scene from black to white based on distance
gl_FragColor = vec4(depth, depth, depth, 1.0);
}
```

```javascript
material.setParameter('matrix_depth_uv', view.depthUvMatrix.data);
```

```javascript
material.setParameter('depth_to_meters', view.depthValueToMeters);
```

### _updateTextureColor()

### _updateDepth()

#### 매개변수

- `frame`: `XRFrame` - XRFrame from requestAnimationFrame callback.

### updateTransforms()

#### 매개변수

- `transform`: `Mat4|null` - World Transform of a parents GraphNode.

### getDepth()

Get a depth value from depth information in meters. The specified UV is in the range 0..1, with the origin in the top-left corner of the depth texture.

#### 매개변수

- `u`: `number` - U coordinate of pixel in depth texture, which is in range from 0.0 to
- `v`: `number` - V coordinate of pixel in depth texture, which is in range from 0.0 to

#### 반환

`number|null`: Depth in meters or null if depth information is currently not

#### 예제

```javascript
const depth = view.getDepth(u, v);
if (depth !== null) {
// depth in meters
}
```

## 정적 속성

### EVENT_DEPTHRESIZE

