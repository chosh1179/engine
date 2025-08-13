# ScriptAttributes

**카테고리:** Script

## 메서드

### 생성자

#### 매개변수

- `app`: `Application` - The working application
- `schema`: `AttributeSchema` - The attribute schema used to resolve properties
- `value`: `*` - The raw value to create
- `current`: `*` - The existing value
- `app`: `Application` - The application instance
- `attributeSchemaMap`: `Object<string, AttributeSchema>` - A map of names to Schemas
- `data`: `Object<string, *>` - A Map of data to assign to the Script instance
- `script`: `Script` - A Script instance to assign values on
- `scriptType`: `typeof ScriptType` - Script Type that attributes relate to.

#### 반환

`*`: The return value

### add()

Add Attribute.

#### 매개변수

- `name`: `string` - Name of an attribute.
- `args`: `object` - Object with Arguments for an attribute.
- `args.type`: `("boolean"|"number"|"string"|"json"|"asset"|"entity"|"rgb"|"rgba"|"vec2"|"vec3"|"vec4"|"curve")` - Type
- `args.default` (선택사항): `*` - Default attribute value.
- `args.title` (선택사항): `string` - Title for Editor's for field UI.
- `args.description` (선택사항): `string` - Description for Editor's for field UI.
- `args.placeholder` (선택사항): `string|string[]` - Placeholder for Editor's for field UI.
- `args.array` (선택사항): `boolean` - If attribute can hold single or multiple values.
- `args.size` (선택사항): `number` - If attribute is array, maximum number of values can be set.
- `args.min` (선택사항): `number` - Minimum value for type 'number', if max and min defined, slider
- `args.max` (선택사항): `number` - Maximum value for type 'number', if max and min defined, slider
- `args.precision` (선택사항): `number` - Level of precision for field type 'number' with floating
- `args.step` (선택사항): `number` - Step value for type 'number'. The amount used to increment the
- `args.assetType` (선택사항): `string` - Name of asset type to be used in 'asset' type attribute
- `args.curves` (선택사항): `string[]` - List of names for Curves for field type 'curve'.
- `args.color` (선택사항): `string` - String of color channels for Curves for field type 'curve',
- `args.enum` (선택사항): `object[]` - List of fixed choices for field, defined as array of objects,
- `args.schema` (선택사항): `object[]` - List of attributes for type 'json'. Each attribute

#### 예제

```javascript
PlayerController.attributes.add('fullName', {
type: 'string'
});
```

```javascript
PlayerController.attributes.add('speed', {
type: 'number',
title: 'Speed',
placeholder: 'km/h',
default: 22.2
});
```

```javascript
PlayerController.attributes.add('resolution', {
type: 'number',
default: 32,
enum: [
{ '32x32': 32 },
{ '64x64': 64 },
{ '128x128': 128 }
]
});
```

```javascript
PlayerController.attributes.add('config', {
type: 'json',
schema: [{
name: 'speed',
type: 'number',
title: 'Speed',
placeholder: 'km/h',
default: 22.2
}, {
name: 'resolution',
type: 'number',
default: 32,
enum: [
{ '32x32': 32 },
{ '64x64': 64 },
{ '128x128': 128 }
]
}]
});
```

### remove()

Remove Attribute.

#### 매개변수

- `name`: `string` - Name of an attribute.

#### 반환

`boolean`: True if removed or false if not defined.

#### 예제

```javascript
PlayerController.attributes.remove('fullName');
```

### has()

Detect if Attribute is added.

#### 매개변수

- `name`: `string` - Name of an attribute.

#### 반환

`boolean`: True if Attribute is defined.

#### 예제

```javascript
if (PlayerController.attributes.has('fullName')) {
// attribute fullName is defined
}
```

### get()

Get object with attribute arguments. Note: Changing argument properties will not affect existing Script Instances.

#### 매개변수

- `name`: `string` - Name of an attribute.

#### 반환

`?object`: Arguments with attribute properties.

#### 예제

```javascript
// changing default value for an attribute 'fullName'
var attr = PlayerController.attributes.get('fullName');
if (attr) attr.default = 'Unknown';
```

