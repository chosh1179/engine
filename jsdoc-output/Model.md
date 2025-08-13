# Model

**카테고리:** Graphics

## 메서드

### 생성자

#### 예제

```javascript
// Create a new model
const model = new pc.Model();
```

### clone()

Clones a model. The returned model has a newly created hierarchy and mesh instances, but meshes are shared between the clone and the specified model.

#### 반환

`Model`: A clone of the specified model.

#### 예제

```javascript
const clonedModel = model.clone();
```

### destroy()

Destroys skinning texture and possibly deletes vertex/index buffers of a model. Mesh is reference-counted, so buffers are only deleted if all models with referencing mesh instances were deleted. That means all in-scene models + the "base" one (asset.resource) which is created when the model is parsed. It is recommended to use asset.unload() instead, which will also remove the model from the scene.

### generateWireframe()

Generates the necessary internal data for a model to be renderable as wireframe. Once this function has been called, any mesh instance in the model can have its renderStyle property set to {@link RENDERSTYLE_WIREFRAME}.

#### 예제

```javascript
model.generateWireframe();
for (let i = 0; i < model.meshInstances.length; i++) {
model.meshInstances[i].renderStyle = pc.RENDERSTYLE_WIREFRAME;
}
```

