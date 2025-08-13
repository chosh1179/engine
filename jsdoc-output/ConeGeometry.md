# ConeGeometry

**카테고리:** Graphics

A procedural cone-shaped geometry. Typically, you would: 1. Create a ConeGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.ConeGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

## 메서드

### 생성자

A procedural cone-shaped geometry. Typically, you would: 1. Create a ConeGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.ConeGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

#### 매개변수

- `opts` (선택사항): `object` - Options object.
- `opts.baseRadius` (선택사항): `number` - The base radius of the cone. Defaults to 0.5.
- `opts.peakRadius` (선택사항): `number` - The peak radius of the cone. Defaults to 0.
- `opts.height` (선택사항): `number` - The length of the body of the cone. Defaults to 1.
- `opts.heightSegments` (선택사항): `number` - The number of divisions along the length of the cone.
- `opts.capSegments` (선택사항): `number` - The number of divisions around the tubular body of the
- `opts.calculateTangents` (선택사항): `boolean` - Generate tangent information. Defaults to false.

#### 예제

```javascript
const geometry = new pc.ConeGeometry({
baseRadius: 1,
height: 2,
heightSegments: 2,
capSegments: 20
});
```

