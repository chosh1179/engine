# GSplatComponent

**카테고리:** Graphics

## 속성

### _assetReference

**타입:** `GSplatInstance|null`

## 메서드

### 생성자

#### 매개변수

- `system`: `GSplatComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

### destroyInstance()

Sets a custom object space bounding box for visibility culling of the attached gsplat.

#### 매개변수

- `value`: `ShaderMaterial` - The material instance.

### hide()

Stop rendering this component without removing its mesh instance from the scene hierarchy.

### show()

Enable rendering of the component if hidden using {@link GSplatComponent#hide}.

