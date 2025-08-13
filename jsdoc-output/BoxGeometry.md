# BoxGeometry

**카테고리:** Graphics

A procedural box-shaped geometry. Typically, you would: 1. Create a BoxGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.BoxGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

## 메서드

### 생성자

A procedural box-shaped geometry. Typically, you would: 1. Create a BoxGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.BoxGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```

#### 매개변수

- `opts` (선택사항): `object` - Options object.
- `opts.halfExtents` (선택사항): `Vec3` - The half dimensions of the box in each axis. Defaults to
- `opts.widthSegments` (선택사항): `number` - The number of divisions along the X axis of the box.
- `opts.lengthSegments` (선택사항): `number` - The number of divisions along the Z axis of the box.
- `opts.heightSegments` (선택사항): `number` - The number of divisions along the Y axis of the box.
- `opts.calculateTangents` (선택사항): `boolean` - Generate tangent information. Defaults to false.
- `opts.yOffset` (선택사항): `number` - Move the box vertically by given offset in local space. Pass

#### 예제

```javascript
const geometry = new pc.BoxGeometry({
halfExtents: new pc.Vec3(1, 1, 1),
widthSegments: 2,
lengthSegments: 2,
heightSegments: 2
});
```

