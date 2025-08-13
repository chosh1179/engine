# TorusGeometry

**카테고리:** Graphics

A procedural torus-shaped geometry. Typically, you would: 1. Create a TorusGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.TorusGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

## 메서드

### 생성자

A procedural torus-shaped geometry. Typically, you would: 1. Create a TorusGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.TorusGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

#### 매개변수

- `opts` (선택사항): `object` - Options object.
- `opts.tubeRadius` (선택사항): `number` - The radius of the tube forming the body of the torus.
- `opts.ringRadius` (선택사항): `number` - The radius from the centre of the torus to the centre of the
- `opts.sectorAngle` (선택사항): `number` - The sector angle in degrees of the ring of the torus.
- `opts.segments` (선택사항): `number` - The number of radial divisions forming cross-sections of the
- `opts.sides` (선택사항): `number` - The number of divisions around the tubular body of the torus ring.
- `opts.calculateTangents` (선택사항): `boolean` - Generate tangent information. Defaults to false.

#### 예제

```javascript
const geometry = new pc.TorusGeometry({
tubeRadius: 1,
ringRadius: 2,
sectorAngle: 360,
segments: 30,
sides: 20
});
```

