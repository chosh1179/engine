# VertexFormat

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this vertex
- `description`: `AttributeDescription[]` - An array of vertex attribute descriptions.
- `vertexCount` (선택사항): `number` - When specified, vertex format will be set up for

#### 예제

```javascript
// Specify 3-component positions (x, y, z)
const vertexFormat = new pc.VertexFormat(graphicsDevice, [
{ semantic: pc.SEMANTIC_POSITION, components: 3, type: pc.TYPE_FLOAT32 }
]);
```

```javascript
// Specify 2-component positions (x, y), a texture coordinate (u, v) and a vertex color (r, g, b, a)
const vertexFormat = new pc.VertexFormat(graphicsDevice, [
{ semantic: pc.SEMANTIC_POSITION, components: 2, type: pc.TYPE_FLOAT32 },
{ semantic: pc.SEMANTIC_TEXCOORD0, components: 2, type: pc.TYPE_FLOAT32 },
{ semantic: pc.SEMANTIC_COLOR, components: 4, type: pc.TYPE_UINT8, normalize: true }
]);
```

### update()

The {@link VertexFormat} used to store matrices of type {@link Mat4} for hardware instancing.

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to create this vertex

#### 반환

`VertexFormat`: The default instancing vertex format.

### _evaluateHash()

Evaluates hash values for the format allowing fast compare of batching / rendering compatibility.

