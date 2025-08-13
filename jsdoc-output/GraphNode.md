# GraphNode

Helper function that handles signature overloading to receive a test function.

## 속성

### name

**타입:** `string`

Helper function that handles signature overloading to receive a test function.

## 메서드

### 생성자

Helper function that handles signature overloading to receive a test function.

#### 매개변수

- `attr`: `FindNodeCallback|string` - Attribute or lambda.
- `value` (선택사항): `*` - Optional value in case of `attr` being a `string`
- `node`: `GraphNode` - Current node.
- `test`: `FindNodeCallback` - Test function.
- `node`: `GraphNode` - The current graph node.
- `node`: `GraphNode` - The current graph node.
- `name` (선택사항): `string` - The non-unique name of a graph node. Defaults to 'Untitled'.

#### 반환

`FindNodeCallback`: Test function that receives a GraphNode and returns a boolean.

### _notifyHierarchyStateChanged()

Gets the normalized local space X-axis vector of the graph node in world space.

#### 매개변수

- `node`: `GraphNode` - Graph node to update.
- `enabled`: `boolean` - True if enabled in the hierarchy, false if disabled.

### _onHierarchyStateChanged()

Called when the enabled flag of the entity or one of its parents changes.

#### 매개변수

- `enabled`: `boolean` - True if enabled in the hierarchy, false if disabled.

### _cloneInternal()

#### 매개변수

- `clone`: `this` - The cloned graph node to copy into.

### clone()

Clone a graph node.

#### 반환

`this`: A clone of the specified graph node.

### copy()

Copy a graph node.

#### 매개변수

- `source`: `GraphNode` - The graph node to copy.

#### 반환

`GraphNode`: The destination graph node.

### destroy()

Destroy the graph node and all of its descendants. First, the graph node is removed from the hierarchy. This is then repeated recursively for all descendants of the graph node. The last thing the graph node does is fire the `destroy` event.

#### 예제

```javascript
const firstChild = graphNode.children[0];
firstChild.destroy(); // destroy child and all of its descendants
```

### find()

Search the graph node and all of its descendants for the nodes that satisfy some search criteria.

#### 매개변수

- `attr`: `FindNodeCallback|string` - This can either be a function or a string. If it's a
- `value` (선택사항): `*` - If the first argument (attr) is a property name then this value

#### 반환

`GraphNode[]`: The array of graph nodes that match the search criteria.

#### 예제

```javascript
// Finds all nodes that have a model component and have 'door' in their lower-cased name
const doors = house.find((node) => {
return node.model && node.name.toLowerCase().indexOf('door') !== -1;
});
```

```javascript
// Finds all nodes that have the name property set to 'Test'
const entities = parent.find('name', 'Test');
```

### findOne()

Search the graph node and all of its descendants for the first node that satisfies some search criteria.

#### 매개변수

- `attr`: `FindNodeCallback|string` - This can either be a function or a string. If it's a
- `value` (선택사항): `*` - If the first argument (attr) is a property name then this value

#### 반환

`GraphNode|null`: A graph node that match the search criteria. Returns null if no

#### 예제

```javascript
// Find the first node that is called 'head' and has a model component
const head = player.findOne((node) => {
return node.model && node.name === 'head';
});
```

```javascript
// Finds the first node that has the name property set to 'Test'
const node = parent.findOne('name', 'Test');
```

### findByTag()

Return all graph nodes that satisfy the search query. Query can be simply a string, or comma separated strings, to have inclusive results of assets that match at least one query. A query that consists of an array of tags can be used to match graph nodes that have each tag of array.

#### 매개변수

- `query`: `...*` - Name of a tag or array of tags.

#### 반환

`GraphNode[]`: A list of all graph nodes that match the query.

#### 예제

```javascript
// Return all graph nodes that tagged by `animal`
const animals = node.findByTag("animal");
```

```javascript
// Return all graph nodes that tagged by `bird` OR `mammal`
const birdsAndMammals = node.findByTag("bird", "mammal");
```

```javascript
// Return all assets that tagged by `carnivore` AND `mammal`
const meatEatingMammals = node.findByTag(["carnivore", "mammal"]);
```

```javascript
// Return all assets that tagged by (`carnivore` AND `mammal`) OR (`carnivore` AND `reptile`)
const meatEatingMammalsAndReptiles = node.findByTag(["carnivore", "mammal"], ["carnivore", "reptile"]);
```

### findByName()

Get the first node found in the graph with the name. The search is depth first.

#### 매개변수

- `name`: `string` - The name of the graph.

#### 반환

`GraphNode|null`: The first node to be found matching the supplied name. Returns

### findByPath()

Get the first node found in the graph by its full path in the graph. The full path has this form 'parent/child/sub-child'. The search is depth first.

#### 매개변수

- `path`: `string|string[]` - The full path of the GraphNode as either a string or array

#### 반환

`GraphNode|null`: The first node to be found matching the supplied path. Returns

#### 예제

```javascript
// String form
const grandchild = this.entity.findByPath('child/grandchild');
```

```javascript
// Array form
const grandchild = this.entity.findByPath(['child', 'grandchild']);
```

### forEach()

Executes a provided function once on this graph node and all of its descendants.

#### 매개변수

- `callback`: `ForEachNodeCallback` - The function to execute on the graph node and each
- `thisArg` (선택사항): `object` - Optional value to use as this when executing callback function.

#### 예제

```javascript
// Log the path and name of each node in descendant tree starting with "parent"
parent.forEach((node) => {
console.log(node.path + "/" + node.name);
});
```

### isDescendantOf()

Check if node is descendant of another node.

#### 매개변수

- `node`: `GraphNode` - Potential ancestor of node.

#### 반환

`boolean`: If node is descendant of another node.

#### 예제

```javascript
if (roof.isDescendantOf(house)) {
// roof is descendant of house entity
}
```

### isAncestorOf()

Check if node is ancestor for another node.

#### 매개변수

- `node`: `GraphNode` - Potential descendant of node.

#### 반환

`boolean`: If node is ancestor for another node.

#### 예제

```javascript
if (body.isAncestorOf(foot)) {
// foot is within body's hierarchy
}
```

### getEulerAngles()

Get the world space rotation for the specified GraphNode in Euler angles. The angles are in degrees and in XYZ order. Important: The value returned by this function should be considered read-only. In order to set the world space rotation of the graph node, use {@link setEulerAngles}.

#### 반환

`Vec3`: The world space rotation of the graph node in Euler angle form.

#### 예제

```javascript
const angles = this.entity.getEulerAngles();
angles.y = 180; // rotate the entity around Y by 180 degrees
this.entity.setEulerAngles(angles);
```

### getLocalEulerAngles()

Get the local space rotation for the specified GraphNode in Euler angles. The angles are in degrees and in XYZ order. Important: The value returned by this function should be considered read-only. In order to set the local space rotation of the graph node, use {@link setLocalEulerAngles}.

#### 반환

`Vec3`: The local space rotation of the graph node as Euler angles in XYZ order.

#### 예제

```javascript
const angles = this.entity.getLocalEulerAngles();
angles.y = 180;
this.entity.setLocalEulerAngles(angles);
```

### getLocalPosition()

Get the position in local space for the specified GraphNode. The position is returned as a {@link Vec3}. The returned vector should be considered read-only. To update the local position, use {@link setLocalPosition}.

#### 반환

`Vec3`: The local space position of the graph node.

#### 예제

```javascript
const position = this.entity.getLocalPosition();
position.x += 1; // move the entity 1 unit along x.
this.entity.setLocalPosition(position);
```

### getLocalRotation()

Get the rotation in local space for the specified GraphNode. The rotation is returned as a {@link Quat}. The returned quaternion should be considered read-only. To update the local rotation, use {@link setLocalRotation}.

#### 반환

`Quat`: The local space rotation of the graph node as a quaternion.

#### 예제

```javascript
const rotation = this.entity.getLocalRotation();
```

### getLocalScale()

Get the scale in local space for the specified GraphNode. The scale is returned as a {@link Vec3}. The returned vector should be considered read-only. To update the local scale, use {@link setLocalScale}.

#### 반환

`Vec3`: The local space scale of the graph node.

#### 예제

```javascript
const scale = this.entity.getLocalScale();
scale.x = 100;
this.entity.setLocalScale(scale);
```

### getLocalTransform()

Get the local transform matrix for this graph node. This matrix is the transform relative to the node's parent's world transformation matrix.

#### 반환

`Mat4`: The node's local transformation matrix.

#### 예제

```javascript
const transform = this.entity.getLocalTransform();
```

### getPosition()

Get the world space position for the specified GraphNode. The position is returned as a {@link Vec3}. The value returned by this function should be considered read-only. In order to set the world space position of the graph node, use {@link setPosition}.

#### 반환

`Vec3`: The world space position of the graph node.

#### 예제

```javascript
const position = this.entity.getPosition();
position.x = 10;
this.entity.setPosition(position);
```

### getRotation()

Get the world space rotation for the specified GraphNode. The rotation is returned as a {@link Quat}. The value returned by this function should be considered read-only. In order to set the world space rotation of the graph node, use {@link setRotation}.

#### 반환

`Quat`: The world space rotation of the graph node as a quaternion.

#### 예제

```javascript
const rotation = this.entity.getRotation();
```

### getScale()

Get the world space scale for the specified GraphNode. The returned value will only be correct for graph nodes that have a non-skewed world transform (a skew can be introduced by the compounding of rotations and scales higher in the graph node hierarchy). The scale is returned as a {@link Vec3}. The value returned by this function should be considered read-only. Note that it is not possible to set the world space scale of a graph node directly.

#### 반환

`Vec3`: The world space scale of the graph node.

#### 예제

```javascript
const scale = this.entity.getScale();
```

### getWorldTransform()

Get the world transformation matrix for this graph node.

#### 반환

`Mat4`: The node's world transformation matrix.

#### 예제

```javascript
const transform = this.entity.getWorldTransform();
```

### remove()

Gets the cached value of negative scale sign of the world transform.

#### 반환

`number`: -1 if world transform has negative scale, 1 otherwise.

### reparent()

Remove graph node from current parent and add as child to new parent.

#### 매개변수

- `parent`: `GraphNode` - New parent to attach graph node to.
- `index` (선택사항): `number` - The child index where the child node should be placed.

### setLocalEulerAngles()

Sets the local space rotation of the specified graph node using Euler angles. Eulers are interpreted in XYZ order.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - Rotation around local space x-axis in degrees.
- `y`: `number` - Rotation around local space y-axis in degrees.
- `z`: `number` - Rotation around local space z-axis in degrees.
- `angles`: `Vec3` - Vector holding rotations around local space axes in degrees.
- `x`: `number|Vec3` - Rotation around local space x-axis in degrees or vector holding rotations around local space axes in degrees.
- `y` (선택사항): `number` - Rotation around local space y-axis in degrees.
- `z` (선택사항): `number` - Rotation around local space z-axis in degrees.

#### 반환

`void`: * @example

#### 예제

```javascript
// Set rotation of 90 degrees around y-axis via 3 numbers
this.entity.setLocalEulerAngles(0, 90, 0);
```

```javascript
// Set rotation of 90 degrees around y-axis via a vector
const angles = new pc.Vec3(0, 90, 0);
this.entity.setLocalEulerAngles(angles);
```

### setLocalPosition()

Sets the local space position of the specified graph node.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-coordinate of local space position.
- `y`: `number` - Y-coordinate of local space position.
- `z`: `number` - Z-coordinate of local space position.
- `position`: `Vec3` - Vector holding local space position.
- `x`: `number|Vec3` - X-coordinate of local space position or vector holding local space position.
- `y` (선택사항): `number` - Y-coordinate of local space position.
- `z` (선택사항): `number` - Z-coordinate of local space position.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.setLocalPosition(0, 10, 0);
```

```javascript
const pos = new pc.Vec3(0, 10, 0);
this.entity.setLocalPosition(pos);
```

### setLocalRotation()

Sets the local space rotation of the specified graph node.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-component of local space quaternion rotation.
- `y`: `number` - Y-component of local space quaternion rotation.
- `z`: `number` - Z-component of local space quaternion rotation.
- `w`: `number` - W-component of local space quaternion rotation.
- `rotation`: `Quat` - Quaternion holding local space rotation.
- `x`: `number|Quat` - X-component of local space quaternion rotation or quaternion holding local space rotation.
- `y` (선택사항): `number` - Y-component of local space quaternion rotation.
- `z` (선택사항): `number` - Z-component of local space quaternion rotation.
- `w` (선택사항): `number` - W-component of local space quaternion rotation.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.setLocalRotation(0, 0, 0, 1);
```

```javascript
const q = new pc.Quat();
this.entity.setLocalRotation(q);
```

### setLocalScale()

Sets the local space scale factor of the specified graph node.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-coordinate of local space scale.
- `y`: `number` - Y-coordinate of local space scale.
- `z`: `number` - Z-coordinate of local space scale.
- `scale`: `Vec3` - Vector holding local space scale.
- `x`: `number|Vec3` - X-coordinate of local space scale or vector holding local space scale.
- `y` (선택사항): `number` - Y-coordinate of local space scale.
- `z` (선택사항): `number` - Z-coordinate of local space scale.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.setLocalScale(10, 10, 10);
```

```javascript
const scale = new pc.Vec3(10, 10, 10);
this.entity.setLocalScale(scale);
```

### setPosition()

Sets the world space position of the specified graph node.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-coordinate of world space position.
- `y`: `number` - Y-coordinate of world space position.
- `z`: `number` - Z-coordinate of world space position.
- `position`: `Vec3` - Vector holding world space position.
- `x`: `number|Vec3` - X-coordinate of world space position or vector holding world space position.
- `y` (선택사항): `number` - Y-coordinate of world space position.
- `z` (선택사항): `number` - Z-coordinate of world space position.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.setPosition(0, 10, 0);
```

```javascript
const position = new pc.Vec3(0, 10, 0);
this.entity.setPosition(position);
```

### setRotation()

Sets the world space rotation of the specified graph node.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-component of world space quaternion rotation.
- `y`: `number` - Y-component of world space quaternion rotation.
- `z`: `number` - Z-component of world space quaternion rotation.
- `w`: `number` - W-component of world space quaternion rotation.
- `rotation`: `Quat` - Quaternion holding world space rotation.
- `x`: `number|Quat` - X-component of world space quaternion rotation or quaternion holding world space rotation.
- `y` (선택사항): `number` - Y-component of world space quaternion rotation.
- `z` (선택사항): `number` - Z-component of world space quaternion rotation.
- `w` (선택사항): `number` - W-component of world space quaternion rotation.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.setRotation(0, 0, 0, 1);
```

```javascript
const rotation = new pc.Quat();
this.entity.setRotation(rotation);
```

### setPositionAndRotation()

Sets the world space position and rotation of the specified graph node. This is faster than setting the position and rotation independently.

#### 매개변수

- `position`: `Vec3` - The world space position to set.
- `rotation`: `Quat` - The world space rotation to set.

#### 예제

```javascript
const position = new pc.Vec3(0, 10, 0);
const rotation = new pc.Quat().setFromEulerAngles(0, 90, 0);
this.entity.setPositionAndRotation(position, rotation);
```

### setEulerAngles()

Sets the world space rotation of the specified graph node using Euler angles. Eulers are interpreted in XYZ order.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - Rotation around world space x-axis in degrees.
- `y`: `number` - Rotation around world space y-axis in degrees.
- `z`: `number` - Rotation around world space z-axis in degrees.
- `angles`: `Vec3` - Vector holding rotations around world space axes in degrees.
- `x`: `number|Vec3` - Rotation around world space x-axis in degrees or vector holding rotations around world space axes in degrees.
- `y` (선택사항): `number` - Rotation around world space y-axis in degrees.
- `z` (선택사항): `number` - Rotation around world space z-axis in degrees.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.setEulerAngles(0, 90, 0);
```

```javascript
const angles = new pc.Vec3(0, 90, 0);
this.entity.setEulerAngles(angles);
```

### addChild()

Add a new child to the child list and update the parent value of the child node. If the node already had a parent, it is removed from its child list.

#### 매개변수

- `node`: `GraphNode` - The new child to add.

#### 예제

```javascript
const e = new pc.Entity(app);
this.entity.addChild(e);
```

### addChildAndSaveTransform()

Add a child to this node, maintaining the child's transform in world space. If the node already had a parent, it is removed from its child list.

#### 매개변수

- `node`: `GraphNode` - The child to add.

#### 예제

```javascript
const e = new pc.Entity(app);
this.entity.addChildAndSaveTransform(e);
```

### insertChild()

Insert a new child to the child list at the specified index and update the parent value of the child node. If the node already had a parent, it is removed from its child list.

#### 매개변수

- `node`: `GraphNode` - The new child to insert.
- `index`: `number` - The index in the child list of the parent where the new node will be

#### 예제

```javascript
const e = new pc.Entity(app);
this.entity.insertChild(e, 1);
```

### _prepareInsertChild()

Prepares node for being inserted to a parent node, and removes it from the previous parent.

#### 매개변수

- `node`: `GraphNode` - The node being inserted.

### _fireOnHierarchy()

Fires an event on all children of the node. The event `name` is fired on the first (root) node only. The event `nameHierarchy` is fired for all children.

#### 매개변수

- `name`: `string` - The name of the event to fire on the root.
- `nameHierarchy`: `string` - The name of the event to fire for all descendants.
- `parent`: `GraphNode` - The parent of the node being added/removed from the hierarchy.

### _onInsertChild()

Called when a node is inserted into a node's child list.

#### 매개변수

- `node`: `GraphNode` - The node that was inserted.

### _updateGraphDepth()

Recurse the hierarchy and update the graph depth at each node.

### removeChild()

Remove the node from the child list and update the parent value of the child.

#### 매개변수

- `child`: `GraphNode` - The node to remove.

#### 예제

```javascript
const child = this.entity.children[0];
this.entity.removeChild(child);
```

### syncHierarchy()

Updates the world transformation matrices at this node and all of its descendants.

### lookAt()

Reorients the graph node so that the negative z-axis points towards the target.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-component of the world space coordinate to look at.
- `y`: `number` - Y-component of the world space coordinate to look at.
- `z`: `number` - Z-component of the world space coordinate to look at.
- `ux` (선택사항): `number` - X-component of the up vector for the look at transform. Defaults to 0.
- `uy` (선택사항): `number` - Y-component of the up vector for the look at transform. Defaults to 1.
- `uz` (선택사항): `number` - Z-component of the up vector for the look at transform. Defaults to 0.
- `target`: `Vec3` - The world space coordinate to look at.
- `up` (선택사항): `Vec3` - The world space up vector for look at transform. Defaults to {@link Vec3.UP}.
- `x`: `number|Vec3` - If passing a 3D vector, this is the world space coordinate to look at.
- `y` (선택사항): `number|Vec3` - If passing a 3D vector, this is the world space up vector for look at
- `z` (선택사항): `number` - Z-component of the world space coordinate to look at.
- `ux` (선택사항): `number` - X-component of the up vector for the look at transform. Defaults to 0.
- `uy` (선택사항): `number` - Y-component of the up vector for the look at transform. Defaults to 1.
- `uz` (선택사항): `number` - Z-component of the up vector for the look at transform. Defaults to 0.

#### 반환

`void`: * @example

#### 예제

```javascript
// Look at the world space origin, using the (default) positive y-axis for up
this.entity.lookAt(0, 0, 0);
```

```javascript
// Look at world space coordinate [10, 10, 10], using the negative world y-axis for up
this.entity.lookAt(10, 10, 10, 0, -1, 0);
```

```javascript
// Look at another entity, using the (default) positive y-axis for up
const target = otherEntity.getPosition();
this.entity.lookAt(target);
```

```javascript
// Look at another entity, using the negative world y-axis for up
const target = otherEntity.getPosition();
this.entity.lookAt(target, pc.Vec3.DOWN);
```

### translate()

Translates the graph node in world space by the specified translation vector.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-coordinate of world space translation.
- `y`: `number` - Y-coordinate of world space translation.
- `z`: `number` - Z-coordinate of world space translation.
- `translation`: `Vec3` - Vector holding world space translation.
- `x`: `number|Vec3` - X-coordinate of world space translation or vector holding world space translation.
- `y` (선택사항): `number` - Y-coordinate of world space translation.
- `z` (선택사항): `number` - Z-coordinate of world space translation.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.translate(10, 0, 0);
```

```javascript
const translation = new pc.Vec3(10, 0, 0);
this.entity.translate(translation);
```

### translateLocal()

Translates the graph node in local space by the specified translation vector.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - X-coordinate of local space translation.
- `y`: `number` - Y-coordinate of local space translation.
- `z`: `number` - Z-coordinate of local space translation.
- `translation`: `Vec3` - Vector holding local space translation.
- `x`: `number|Vec3` - X-coordinate of local space translation or vector holding local space translation.
- `y` (선택사항): `number` - Y-coordinate of local space translation.
- `z` (선택사항): `number` - Z-coordinate of local space translation.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.translateLocal(10, 0, 0);
```

```javascript
const t = new pc.Vec3(10, 0, 0);
this.entity.translateLocal(t);
```

### rotate()

Rotates the graph node in world space by the specified Euler angles. Eulers are specified in degrees in XYZ order.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - Rotation around world space x-axis in degrees.
- `y`: `number` - Rotation around world space y-axis in degrees.
- `z`: `number` - Rotation around world space z-axis in degrees.
- `rotation`: `Vec3` - Vector holding world space rotation.
- `x`: `number|Vec3` - Rotation around world space x-axis in degrees or vector holding world space rotation.
- `y` (선택사항): `number` - Rotation around world space y-axis in degrees.
- `z` (선택사항): `number` - Rotation around world space z-axis in degrees.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.rotate(0, 90, 0);
```

```javascript
const rotation = new pc.Vec3(0, 90, 0);
this.entity.rotate(rotation);
```

### rotateLocal()

Rotates the graph node in local space by the specified Euler angles. Eulers are specified in degrees in XYZ order.

#### 오버로드

**오버로드 1:**

```

```

**오버로드 2:**

```

```

#### 매개변수

- `x`: `number` - Rotation around local space x-axis in degrees.
- `y`: `number` - Rotation around local space y-axis in degrees.
- `z`: `number` - Rotation around local space z-axis in degrees.
- `rotation`: `Vec3` - Vector holding local space rotation.
- `x`: `number|Vec3` - Rotation around local space x-axis in degrees or vector holding local space rotation.
- `y` (선택사항): `number` - Rotation around local space y-axis in degrees.
- `z` (선택사항): `number` - Rotation around local space z-axis in degrees.

#### 반환

`void`: * @example

#### 예제

```javascript
this.entity.rotateLocal(0, 90, 0);
```

```javascript
const rotation = new pc.Vec3(0, 90, 0);
this.entity.rotateLocal(rotation);
```

