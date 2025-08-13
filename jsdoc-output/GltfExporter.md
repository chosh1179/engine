# GltfExporter

**카테고리:** Exporter

## 메서드

### collectResources()

### build()

Converts a hierarchy of entities to GLB format.

#### 매개변수

- `entity`: `Entity` - The root of the entity hierarchy to convert.
- `options`: `object` - Object for passing optional arguments.
- `options.maxTextureSize` (선택사항): `number` - Maximum texture size. Texture is resized if over the size.
- `options.stripUnusedAttributes` (선택사항): `boolean` - If true, removes unused vertex attributes:

#### 반환

`Promise<ArrayBuffer>`: - The GLB file content.

