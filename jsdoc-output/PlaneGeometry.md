# PlaneGeometry

**카테고리:** Graphics

A procedural plane-shaped geometry. Typically, you would: 1. Create a PlaneGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.PlaneGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

## 메서드

### 생성자

A procedural plane-shaped geometry. Typically, you would: 1. Create a PlaneGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.PlaneGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

#### 매개변수

- `opts` (선택사항): `object` - Options object.
- `opts.halfExtents` (선택사항): `Vec2` - The half dimensions of the plane in the X and Z axes.
- `opts.widthSegments` (선택사항): `number` - The number of divisions along the X axis of the plane.
- `opts.lengthSegments` (선택사항): `number` - The number of divisions along the Z axis of the plane.
- `opts.calculateTangents` (선택사항): `boolean` - Generate tangent information. Defaults to false.

#### 예제

```javascript
const geometry = new pc.PlaneGeometry({
halfExtents: new pc.Vec2(1, 1),
widthSegments: 10,
lengthSegments: 10
});
```

