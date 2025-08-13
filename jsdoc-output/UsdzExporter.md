# UsdzExporter

**카테고리:** Exporter

## 속성

### meshMap

**타입:** `Map<Mesh, string>`

### materialMap

**타입:** `Map<Material, string>`

Maps a material to a reference (path) inside the usdz container

### materials

A list of generated material usda contents, which are processed at the end

### textureMap

**타입:** `Map<Texture, string>`

A map of texture requests

### nodeNames

**타입:** `Set<string>`

A set of used node names. Used in order to keep them unique.

### files

**타입:** `object`

An object, storing a mapping between the file name and its content. Used as input to fflate to zip up the data.

## 메서드

### build()

#### 매개변수

- `entity`: `Entity` - The root of the entity hierarchy to convert.
- `options`: `object` - Object for passing optional arguments.
- `options.maxTextureSize` (선택사항): `number` - Maximum texture size. Texture is resized if over

#### 반환

`Promise<ArrayBuffer>`: - The USDZ file content.

