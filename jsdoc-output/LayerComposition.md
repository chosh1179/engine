# LayerComposition

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `name` (선택사항): `string` - Optional non-unique name of the layer composition. Defaults to

### push()

Adds a layer (both opaque and semi-transparent parts) to the end of the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to add.

### insert()

Inserts a layer (both opaque and semi-transparent parts) at the chosen index in the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to add.
- `index`: `number` - Insertion position.

### remove()

Removes a layer (both opaque and semi-transparent parts) from {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to remove.

### pushOpaque()

Adds part of the layer with opaque (non semi-transparent) objects to the end of the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to add.

### insertOpaque()

Inserts an opaque part of the layer (non semi-transparent mesh instances) at the chosen index in the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to add.
- `index`: `number` - Insertion position.

### removeOpaque()

Removes an opaque part of the layer (non semi-transparent mesh instances) from {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to remove.

### pushTransparent()

Adds part of the layer with semi-transparent objects to the end of the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to add.

### insertTransparent()

Inserts a semi-transparent part of the layer at the chosen index in the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to add.
- `index`: `number` - Insertion position.

### removeTransparent()

Removes a transparent part of the layer from {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to remove.

### getOpaqueIndex()

Gets index of the opaque part of the supplied layer in the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to find index of.

#### 반환

`number`: The index of the opaque part of the specified layer, or -1 if it is not

### getTransparentIndex()

Gets index of the semi-transparent part of the supplied layer in the {@link LayerComposition#layerList}.

#### 매개변수

- `layer`: `Layer` - A {@link Layer} to find index of.

#### 반환

`number`: The index of the semi-transparent part of the specified layer, or -1 if it

### _updateLayerMaps()

Update maps of layer IDs and names to match the layer list.

### getLayerById()

Finds a layer inside this composition by its ID. Null is returned, if nothing is found.

#### 매개변수

- `id`: `number` - An ID of the layer to find.

#### 반환

`Layer|null`: The layer corresponding to the specified ID. Returns null if layer is

### getLayerByName()

Finds a layer inside this composition by its name. Null is returned, if nothing is found.

#### 매개변수

- `name`: `string` - The name of the layer to find.

#### 반환

`Layer|null`: The layer corresponding to the specified name. Returns null if layer

### sortTransparentLayers()

Used to determine which array of layers has any transparent sublayer that is on top of all the transparent sublayers in the other array.

#### 매개변수

- `layersA`: `number[]` - IDs of layers.
- `layersB`: `number[]` - IDs of layers.

#### 반환

`number`: Returns a negative number if any of the transparent sublayers in layersA

### sortOpaqueLayers()

Used to determine which array of layers has any opaque sublayer that is on top of all the opaque sublayers in the other array.

#### 매개변수

- `layersA`: `number[]` - IDs of layers.
- `layersB`: `number[]` - IDs of layers.

#### 반환

`number`: Returns a negative number if any of the opaque sublayers in layersA is on

