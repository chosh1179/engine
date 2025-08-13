# Lightmapper

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `device`: `GraphicsDevice` - The graphics device used by the lightmapper.
- `root`: `Entity` - The root entity of the scene.
- `scene`: `Scene` - The scene to lightmap.
- `renderer`: `ForwardRenderer` - The renderer.
- `assets`: `AssetRegistry` - Registry of assets to lightmap.

### bake()

Generates and applies the lightmaps.

#### 매개변수

- `nodes`: `Entity[]|null` - An array of entities (with model or render components) to
- `mode` (선택사항): `number` - Baking mode. Can be:

