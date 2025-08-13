# MorphTarget

**카테고리:** Graphics

A Morph Target (also known as Blend Shape) contains deformation data to apply to existing mesh. Multiple morph targets can be blended together on a mesh. This is useful for effects that are hard to achieve with conventional animation and skinning.

## 메서드

### 생성자

A Morph Target (also known as Blend Shape) contains deformation data to apply to existing mesh. Multiple morph targets can be blended together on a mesh. This is useful for effects that are hard to achieve with conventional animation and skinning.

#### 매개변수

- `options`: `object` - Object for passing optional arguments.
- `options.deltaPositions`: `ArrayBuffer` - An array of 3-dimensional vertex position
- `options.deltaNormals` (선택사항): `ArrayBuffer` - An array of 3-dimensional vertex normal
- `options.name` (선택사항): `string` - Name.
- `options.aabb` (선택사항): `BoundingBox` - Bounding box. Will be automatically generated, if
- `options.defaultWeight` (선택사항): `number` - Default blend weight to use for this morph target.
- `options.preserveData` (선택사항): `boolean` - When true, the morph target keeps its data passed using the options,

### clone()

Gets the name of the morph target.

#### 반환

`MorphTarget`: A morph target instance containing the result of the cloning.

