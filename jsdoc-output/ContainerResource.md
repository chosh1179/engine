# ContainerResource

**카테고리:** Graphics

## 메서드

### instantiateModelEntity()

#### 매개변수

- `options` (선택사항): `object` - The initialization data for the model component type

#### 반환

`Entity`: A single entity with a model component. Model component internally

#### 예제

```javascript
// load a glb file and instantiate an entity with a model component based on it
app.assets.loadFromUrl("statue.glb", "container", (err, asset) => {
const entity = asset.resource.instantiateModelEntity({
castShadows: true
});
app.root.addChild(entity);
});
```

### instantiateRenderEntity()

Instantiates an entity with a render component.

#### 매개변수

- `options` (선택사항): `object` - The initialization data for the render component type

#### 반환

`Entity`: A hierarchy of entities with render components on entities containing

#### 예제

```javascript
// load a glb file and instantiate an entity with a render component based on it
app.assets.loadFromUrl("statue.glb", "container", (err, asset) => {
const entity = asset.resource.instantiateRenderEntity({
castShadows: true
});
app.root.addChild(entity);

// find all render components containing mesh instances, and change blend mode on their materials
const renders = entity.findComponents("render");
renders.forEach((render) => {
render.meshInstances.forEach((meshInstance) => {
meshInstance.material.blendType = pc.BLEND_MULTIPLICATIVE;
meshInstance.material.update();
});
});
});
```

### getMaterialVariants()

Queries the list of available material variants.

#### 반환

`string[]`: An array of variant names.

### applyMaterialVariant()

Applies a material variant to an entity hierarchy.

#### 매개변수

- `entity`: `Entity` - The entity root to which material variants will be applied.
- `name` (선택사항): `string` - The name of the variant, as queried from getMaterialVariants, if

#### 예제

```javascript
// load a glb file and instantiate an entity with a render component based on it
app.assets.loadFromUrl("statue.glb", "container", (err, asset) => {
const entity = asset.resource.instantiateRenderEntity({
castShadows: true
});
app.root.addChild(entity);
const materialVariants = asset.resource.getMaterialVariants();
asset.resource.applyMaterialVariant(entity, materialVariants[0]);
});
```

### applyMaterialVariantInstances()

Applies a material variant to a set of mesh instances. Compared to the applyMaterialVariant, this method allows for setting the variant on a specific set of mesh instances instead of the whole entity.

#### 매개변수

- `instances`: `MeshInstance[]` - An array of mesh instances.
- `name` (선택사항): `string` - The name of the variant, as queried by getMaterialVariants. If null,

#### 예제

```javascript
// load a glb file and instantiate an entity with a render component based on it
app.assets.loadFromUrl("statue.glb", "container", (err, asset) => {
const entity = asset.resource.instantiateRenderEntity({
castShadows: true
});
app.root.addChild(entity);
const materialVariants = asset.resource.getMaterialVariants();
const renders = entity.findComponents("render");
for (let i = 0; i < renders.length; i++) {
const renderComponent = renders[i];
asset.resource.applyMaterialVariantInstances(renderComponent.meshInstances, materialVariants[0]);
}
});
```

### 생성자

Loads files that contain multiple resources. For example glTF files can contain textures, models and animations. For glTF files, the asset options object can be used to pass load time callbacks for handling the various resources at different stages of loading. The table below lists the resource types and the corresponding supported process functions. | resource   | preprocess | process | processAsync | postprocess | | ---------- | :--------: | :-----: | :----------: | :---------: | | global     |      √     |         |              |      √      | | node       |      √     |    √    |              |      √      | | light      |      √     |    √    |              |      √      | | camera     |      √     |    √    |              |      √      | | animation  |      √     |         |              |      √      | | material   |      √     |    √    |              |      √      | | image      |      √     |         |      √       |      √      | | texture    |      √     |         |      √       |      √      | | buffer     |      √     |         |      √       |      √      | | bufferView |      √     |         |      √       |      √      | Additional options that can be passed for glTF files: [options.morphPreserveData] - When true, the morph target keeps its data passed using the options, allowing the clone operation. [options.morphPreferHighPrecision] - When true, high precision storage for morph targets should be preferred. This is faster to create and allows higher precision, but takes more memory and might be slower to render. Defaults to false. [options.skipMeshes] - When true, the meshes from the container are not created. This can be useful if you only need access to textures or animations and similar. For example, to receive a texture preprocess callback: ```javascript const containerAsset = new pc.Asset(filename, 'container', { url: url, filename: filename }, null, { texture: { preprocess: (gltfTexture) => { console.log("texture preprocess"); } } }); ```

#### 매개변수

- `app`: `AppBase` - The running {@link AppBase}.

### _getUrlWithoutParams()

#### 매개변수

- `url`: `string` - The resource URL.

#### 반환

`string`: The URL with query parameters removed.

### _getParser()

#### 매개변수

- `url`: `string` - The resource URL.

#### 반환

`*`: A suitable parser to parse the resource.

### load()

#### 매개변수

- `url`: `string|object` - Either the URL of the resource to load or a structure
- `url.load` (선택사항): `string` - The URL to be used for loading the resource.
- `url.original` (선택사항): `string` - The original URL to be used for identifying the resource
- `callback`: `ResourceHandlerCallback` - The callback used when the resource is loaded or
- `asset` (선택사항): `Asset` - Optional asset that is passed by ResourceLoader.

### open()

#### 매개변수

- `url`: `string` - The URL of the resource to open.
- `data`: `*` - The raw resource data passed by callback from {@link ResourceHandler#load}.
- `asset` (선택사항): `Asset` - Optional asset that is passed by ResourceLoader.

#### 반환

`*`: The parsed resource data.

