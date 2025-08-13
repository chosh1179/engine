# PlayCanvas Engine API 문서

이 문서는 PlayCanvas 엔진의 API를 카테고리별로 정리한 것입니다.

## 카테고리 목록

- [Uncategorized](#uncategorized)
- [Math](#math)
- [Debug](#debug)
- [Exporter](#exporter)
- [Gizmo](#gizmo)
- [Input](#input)
- [Graphics](#graphics)
- [Animation](#animation)
- [Asset](#asset)
- [Sound](#sound)
- [User](#user)
- [Physics](#physics)
- [Script](#script)
- [XR](#xr)

## Uncategorized

- [Debug](Debug.md): Engine debug log system. Note that the logging only executes in the debug build of the engine, and is stripped out in other builds.
- [EventHandle](EventHandle.md): 
- [EventHandler](EventHandler.md): 
- [IndexedList](IndexedList.md): A ordered list-type data structure that can provide item look up by key and can also return a list.
- [MapUtils](MapUtils.md): Map utility functions.
- [BlueNoise](BlueNoise.md): Blue noise based random numbers API.
- [CurveEvaluator](CurveEvaluator.md): 
- [ObjectPool](ObjectPool.md): A pool of reusable objects of the same type. Designed to promote reuse of objects to reduce garbage collection.
- [Preprocessor](Preprocessor.md): Pure static class implementing subset of C-style preprocessor. inspired by: https://github.com/dcodeIO/Preprocessor.js
- [ReadStream](ReadStream.md): Helper class for organized reading of memory.
- [RefCountedCache](RefCountedCache.md): Class implementing reference counting cache for objects. The objects itself is used as the key. If you need a reference counted cache for objects accessed by a key, use {@link RefCountedKeyCache}.
- [Entry](Entry.md): An entry in the RefCountedKeyCache cache, which wraps the object with a reference count.
- [RefCountedObject](RefCountedObject.md): Base class that implements reference counting for objects.
- [SortedLoopArray](SortedLoopArray.md): Helper class used to hold an array of items in a specific order. This array is safe to modify while we loop through it. The class assumes that it holds objects that need to be sorted based on one of their fields.
- [StringIds](StringIds.md): A cache for assigning unique numerical ids to strings.
- [Tags](Tags.md): Tags is a powerful tag management system for categorizing and filtering objects in PlayCanvas applications. It provides an efficient way to attach string identifiers to objects and query them using logical operations. Tags are automatically available on {@link Asset}s and {@link Entity}s (see {@link Asset#tags} and {@link GraphNode#tags}). You can search for specific assets via {@link AssetRegistry#findByTag} and specific entities via {@link GraphNode#findByTag}.
- [URI](URI.md): Create a URI object from constituent parts.
- [WasmModule](WasmModule.md): 
- [TriData](TriData.md): The class for holding triangle data.
- [MiniStats](MiniStats.md): 
- [CameraFrameOptions](CameraFrameOptions.md): 
- [AnimBinder](AnimBinder.md): 
- [DefaultAnimBinder](DefaultAnimBinder.md): Implementation of {@link AnimBinder} for animating a skeleton in the graph-node hierarchy.
- [AnimController](AnimController.md): 
- [AnimCache](AnimCache.md): Internal cache data for the evaluation of a single curve timeline.
- [AnimClip](AnimClip.md): 
- [AnimEvaluator](AnimEvaluator.md): 
- [AnimSnapshot](AnimSnapshot.md): 
- [AnimTargetValue](AnimTargetValue.md): 
- [AnimTarget](AnimTarget.md): Stores the information required by {@link AnimEvaluator} for updating a target value.
- [AppBase](AppBase.md): 
- [AppOptions](AppOptions.md): 
- [Application](Application.md): 
- [AssetFile](AssetFile.md): Wraps a source of asset data.
- [BundleRegistry](BundleRegistry.md): 
- [Bundle](Bundle.md): Represents the resource of a Bundle Asset, which contains an index that maps URLs to DataViews.
- [ButtonComponentData](ButtonComponentData.md): 
- [PostEffectEntry](PostEffectEntry.md): 
- [CollisionComponentData](CollisionComponentData.md): 
- [Trigger](Trigger.md): 
- [Component](Component.md): 
- [MeshInfo](MeshInfo.md): 
- [JointComponent](JointComponent.md): 
- [JointComponentSystem](JointComponentSystem.md): 
- [LayoutCalculator](LayoutCalculator.md): Used to manage layout calculations for {@link LayoutGroupComponent}s.
- [LightComponentData](LightComponentData.md): 
- [ParticleSystemComponentData](ParticleSystemComponentData.md): 
- [ComponentSystemRegistry](ComponentSystemRegistry.md): 
- [ScrollbarComponentData](ScrollbarComponentData.md): 
- [ComponentSystem](ComponentSystem.md): 
- [ZoneComponent](ZoneComponent.md): 
- [ZoneComponentSystem](ZoneComponentSystem.md): 
- [Entity](Entity.md): 
- [CanvasFont](CanvasFont.md): 
- [RenderPassPicker](RenderPassPicker.md): 
- [AnimClipHandler](AnimClipHandler.md): Resource handler used for loading {@link AnimClip} resources.
- [AnimStateGraphHandler](AnimStateGraphHandler.md): Resource handler used for loading {@link AnimStateGraph} resources.
- [BundleHandler](BundleHandler.md): 
- [GSplatHandler](GSplatHandler.md): 
- [ResourceHandler](ResourceHandler.md): 
- [HierarchyHandler](HierarchyHandler.md): 
- [ResourceLoader](ResourceLoader.md): 
- [Untar](Untar.md): A utility class for untaring archives from a fetch request. It processes files from a tar file in a streamed manner, so asset parsing can happen in parallel instead of all at once at the end.
- [I18n](I18n.md): 
- [RenderPassLightmapper](RenderPassLightmapper.md): 
- [GSplatOctreeParser](GSplatOctreeParser.md): 
- [JsonStandardMaterialParser](JsonStandardMaterialParser.md): Convert incoming JSON data into a {@link StandardMaterial}.
- [SogsParser](SogsParser.md): 
- [BasisParser](BasisParser.md): Parser for basis files.
- [DdsParser](DdsParser.md): Legacy texture parser for dds files.
- [HdrParser](HdrParser.md): Texture parser for hdr files.
- [ImgParser](ImgParser.md): Parser for browser-supported image formats.
- [KtxParser](KtxParser.md): Texture parser for ktx files.
- [Ktx2Parser](Ktx2Parser.md): Texture parser for ktx2 files.
- [TextureParser](TextureParser.md): 
- [ApplicationStats](ApplicationStats.md): 
- [Template](Template.md): 
- [DynamicBindGroup](DynamicBindGroup.md): 
- [ComputeParameter](ComputeParameter.md): 
- [DebugGraphics](DebugGraphics.md): 
- [DeviceCache](DeviceCache.md): 
- [DynamicBuffer](DynamicBuffer.md): 
- [UsedBuffer](UsedBuffer.md): 
- [GpuProfiler](GpuProfiler.md): Base class of a simple GPU profiler.
- [MultisampledTextureCache](MultisampledTextureCache.md): Reference counted cache storing multi-sampled versions of depth buffers, which are reference counted and shared between render targets using the same user-specified depth-buffer. This is needed for the cases where the user provided depth buffer is used for depth-pre-pass and then the main render pass - those need to share the same multi-sampled depth buffer.
- [NullIndexBuffer](NullIndexBuffer.md): A Null implementation of the IndexBuffer.
- [NullRenderTarget](NullRenderTarget.md): A Null implementation of the RenderTarget.
- [NullShader](NullShader.md): A Null implementation of the Shader.
- [NullTexture](NullTexture.md): A Null implementation of the Texture.
- [NullVertexBuffer](NullVertexBuffer.md): A Null implementation of the VertexBuffer.
- [ColorAttachmentOps](ColorAttachmentOps.md): 
- [ShaderDefinitionUtils](ShaderDefinitionUtils.md): 
- [ShaderProcessorGLSL](ShaderProcessorGLSL.md): 
- [ShaderProcessorOptions](ShaderProcessorOptions.md): 
- [TextureUtils](TextureUtils.md): A class providing utility functions for textures.
- [UniformBuffer](UniformBuffer.md): 
- [WebglBuffer](WebglBuffer.md): A WebGL implementation of the Buffer.
- [FrameQueriesInfo](FrameQueriesInfo.md): Class holding information about the queries for a single frame.
- [WebglIndexBuffer](WebglIndexBuffer.md): A WebGL implementation of the IndexBuffer.
- [FramebufferPair](FramebufferPair.md): 
- [WebglShaderInput](WebglShaderInput.md): 
- [WebglShader](WebglShader.md): 
- [WebglTexture](WebglTexture.md): 
- [WebglVertexBuffer](WebglVertexBuffer.md): A WebGL implementation of the VertexBuffer.
- [WebgpuBindGroupFormat](WebgpuBindGroupFormat.md): 
- [WebgpuBindGroup](WebgpuBindGroup.md): 
- [WebgpuBuffer](WebgpuBuffer.md): 
- [WebgpuClearRenderer](WebgpuClearRenderer.md): A WebGPU helper class implementing a viewport clear operation. When rendering to a texture, the whole surface can be cleared using loadOp, but if only a viewport needs to be cleared, or if it needs to be cleared later during the rendering, this need to be achieved by rendering a quad. This class renders a full-screen quad, and expects the viewport / scissor to be set up to clip it to only required area.
- [WebgpuCompute](WebgpuCompute.md): A WebGPU implementation of the Compute.
- [WebgpuDebug](WebgpuDebug.md): 
- [WebgpuIndexBuffer](WebgpuIndexBuffer.md): A WebGPU implementation of the IndexBuffer.
- [WebgpuMipmapRenderer](WebgpuMipmapRenderer.md): 
- [WebgpuPipeline](WebgpuPipeline.md): 
- [WebgpuQuerySet](WebgpuQuerySet.md): A wrapper over the GpuQuerySet object, allowing timestamp and occlusion queries. The results are copied back using staging buffers to avoid blocking.
- [ColorAttachment](ColorAttachment.md): 
- [WebgpuResolver](WebgpuResolver.md): 
- [WebgpuShaderProcessorWGSL](WebgpuShaderProcessorWGSL.md): 
- [WebgpuShader](WebgpuShader.md): 
- [WebgpuTexture](WebgpuTexture.md): 
- [WebgpuUniformBuffer](WebgpuUniformBuffer.md): A WebGPU implementation of the UniformBuffer.
- [WebgpuVertexBuffer](WebgpuVertexBuffer.md): A WebGPU implementation of the VertexBuffer.
- [Http](Http.md): 
- [Listener](Listener.md): 
- [InterpolatedKey](InterpolatedKey.md): 
- [CameraShaderParams](CameraShaderParams.md): Internal camera shader parameters, used to generate and use matching shaders.
- [Camera](Camera.md): 
- [RenderAction](RenderAction.md): 
- [CompressUtils](CompressUtils.md): 
- [Decompress](Decompress.md): Reconstruct original object field names in a compressed scene.
- [FrameGraph](FrameGraph.md): 
- [ConeBaseGeometry](ConeBaseGeometry.md): Shared superclass of {@link CapsuleGeometry}, {@link ConeGeometry} and {@link CylinderGeometry}. Use those classes instead of this one.
- [GraphNode](GraphNode.md): Helper function that handles signature overloading to receive a test function.
- [EnvLighting](EnvLighting.md): Helper functions to support prefiltering lighting data.
- [LightCube](LightCube.md): A lighting cube represented by 6 colors, one per cube direction. Use for simple lighting on the particle system.
- [RenderPassColorGrab](RenderPassColorGrab.md): A render pass implementing grab of a color buffer.
- [RenderPassDepthGrab](RenderPassDepthGrab.md): A render pass implementing grab of a depth buffer, used on WebGL 2 and WebGPU devices.
- [RenderPassQuad](RenderPassQuad.md): A render pass implementing rendering of a QuadRender.
- [RenderPassShaderQuad](RenderPassShaderQuad.md): 
- [GSplatInstance](GSplatInstance.md): 
- [GSplatResourceBase](GSplatResourceBase.md): 
- [GSplatResource](GSplatResource.md): 
- [GSplatState](GSplatState.md): 
- [GSplatCentersBuffers](GSplatCentersBuffers.md): 
- [GSplatLayerData](GSplatLayerData.md): 
- [GSplatInfo](GSplatInfo.md): 
- [GSplatIntervalTexture](GSplatIntervalTexture.md): 
- [GSplatManager](GSplatManager.md): 
- [GSplatOctreeNode](GSplatOctreeNode.md): 
- [GSplatOctree](GSplatOctree.md): 
- [GSplatPlacement](GSplatPlacement.md): 
- [GSplatRenderer](GSplatRenderer.md): 
- [GSplatWorkBuffer](GSplatWorkBuffer.md): 
- [LightRenderData](LightRenderData.md): 
- [LitMaterial](LitMaterial.md): LitMaterial comprises a shader chunk implementing the material "front end" (the shader program providing the material surface properties like diffuse, opacity, normals etc) and a set of flags which control the material "back end" (the shader program calculating the lighting, shadows, reflections, fogging etc). The front end and back end together form a complete PBR shader.
- [InstancingData](InstancingData.md): 
- [Render](Render.md): 
- [ForwardRenderer](ForwardRenderer.md): 
- [RenderPassCookieRenderer](RenderPassCookieRenderer.md): 
- [RenderPassForward](RenderPassForward.md): 
- [RenderPassPostprocessing](RenderPassPostprocessing.md): A render pass used to render post-effects.
- [RenderPassShadowDirectional](RenderPassShadowDirectional.md): A render pass used to render directional shadows.
- [RenderPassShadowLocalClustered](RenderPassShadowLocalClustered.md): A render pass used to render local clustered shadows. This is done inside a single render pass, as all shadows are part of a single render target atlas.
- [RenderPassShadowLocalNonClustered](RenderPassShadowLocalNonClustered.md): A render pass used to render local non-clustered shadows. It represents rendering to a single face of shadow map, as each face is a separate render target.
- [RenderPassUpdateClustered](RenderPassUpdateClustered.md): A render pass used to update clustered lighting data - shadows, cookies, world clusters.
- [Renderer](Renderer.md): 
- [ShadowRendererLocal](ShadowRendererLocal.md): 
- [WorldClustersAllocator](WorldClustersAllocator.md): 
- [ProgramLibrary](ProgramLibrary.md): 
- [ShaderGeneratorPassThrough](ShaderGeneratorPassThrough.md): 
- [ShaderPassInfo](ShaderPassInfo.md): 
- [SkyMesh](SkyMesh.md): 

## Math

- [Color](Color.md): An RGBA color. Each color component is a floating point value in the range 0 to 1. The {@link r} (red), {@link g} (green) and {@link b} (blue) components define a color in RGB color space. The {@link a} (alpha) component defines transparency. An alpha of 1 is fully opaque. An alpha of 0 is fully transparent.
- [CurveSet](CurveSet.md): A curve set is a collection of curves.
- [Curve](Curve.md): A curve is a collection of keys (time/value pairs). The shape of the curve is defined by its type that specifies an interpolation scheme for the keys.
- [FloatPacking](FloatPacking.md): 
- [Kernel](Kernel.md): Sampling kernels.
- [Mat3](Mat3.md): 
- [Mat4](Mat4.md): 
- [Quat](Quat.md): 
- [Vec2](Vec2.md): A 2-dimensional vector.
- [Vec3](Vec3.md): 3-dimensional vector.
- [Vec4](Vec4.md): A 4-dimensional vector.
- [BoundingBox](BoundingBox.md): 
- [BoundingSphere](BoundingSphere.md): 
- [Frustum](Frustum.md): 
- [OrientedBox](OrientedBox.md): Oriented Box.
- [Plane](Plane.md): 
- [Ray](Ray.md): An infinite ray.
- [Tri](Tri.md): 

## Debug

- [Tracing](Tracing.md): Log tracing functionality, allowing for tracing of the internal functionality of the engine. Note that the trace logging only takes place in the debug build of the engine and is stripped out in other builds.

## Exporter

- [CoreExporter](CoreExporter.md): 
- [GltfExporter](GltfExporter.md): 
- [UsdzExporter](UsdzExporter.md): 

## Gizmo

- [Gizmo](Gizmo.md): 
- [RotateGizmo](RotateGizmo.md): 
- [ScaleGizmo](ScaleGizmo.md): 
- [TransformGizmo](TransformGizmo.md): 
- [TranslateGizmo](TranslateGizmo.md): 

## Input

- [FlyController](FlyController.md): The fly controller.
- [FocusController](FocusController.md): The focus controller.
- [OrbitController](OrbitController.md): The orbit controller.
- [InputDelta](InputDelta.md): Represents an input delta.
- [Pose](Pose.md): Represents a pose in 3D space, including position and rotation.
- [DualGestureSource](DualGestureSource.md): 
- [GamepadSource](GamepadSource.md): Game pad input source class
- [KeyboardMouseSource](KeyboardMouseSource.md): Keyboard and mouse input source class
- [MultiTouchSource](MultiTouchSource.md): Multi-touch input source class
- [SingleGestureSource](SingleGestureSource.md): Single gesture input source.
- [Controller](Controller.md): 
- [GamePadButton](GamePadButton.md): Get Gamepads from API.
- [KeyboardEvent](KeyboardEvent.md): 
- [Keyboard](Keyboard.md): Convert a browser keyboard event to a PlayCanvas keyboard event.
- [MouseEvent](MouseEvent.md): 
- [Mouse](Mouse.md): 
- [TouchDevice](TouchDevice.md): Manages touch input by handling and dispatching touch events. Extends {@link EventHandler} to fire `touchstart`, `touchend`, `touchmove`, and `touchcancel` events (see {@link TouchEvent}). Detects and processes touch interactions with the attached DOM element, allowing applications to respond to common touch gestures. The TouchDevice instance must be attached to a DOM element before it can detect touch events. Your application's TouchDevice instance is managed and accessible via {@link AppBase#touch}.
- [Touch](Touch.md): 

## Graphics

- [CameraFrame](CameraFrame.md): 
- [RenderPassBloom](RenderPassBloom.md): 
- [RenderPassCoC](RenderPassCoC.md): Render pass implementation of a Circle of Confusion texture generation, used by Depth of Field. This pass generates a CoC texture based on the scene's depth buffer, and focus range and distance parameters. The CoC texture stores far and near CoC values in the red and green channels.
- [RenderPassCompose](RenderPassCompose.md): 
- [RenderPassDepthAwareBlur](RenderPassDepthAwareBlur.md): Render pass implementation of a depth-aware bilateral blur filter.
- [RenderPassDofBlur](RenderPassDofBlur.md): 
- [RenderPassDof](RenderPassDof.md): 
- [RenderPassDownsample](RenderPassDownsample.md): 
- [RenderPassPrepass](RenderPassPrepass.md): 
- [RenderPassSsao](RenderPassSsao.md): Render pass implementation of Screen-Space Ambient Occlusion (SSAO) based on the non-linear depth buffer.
- [RenderPassTAA](RenderPassTAA.md): A render pass implementation of Temporal Anti-Aliasing (TAA).
- [RenderPassUpsample](RenderPassUpsample.md): Render pass implementation of a up-sample filter.
- [OutlineRenderer](OutlineRenderer.md): 
- [CameraComponent](CameraComponent.md): 
- [CameraComponentSystem](CameraComponentSystem.md): 
- [GSplatComponent](GSplatComponent.md): 
- [GSplatComponentSystem](GSplatComponentSystem.md): 
- [LightComponent](LightComponent.md): 
- [LightComponentSystem](LightComponentSystem.md): 
- [ModelComponent](ModelComponent.md): 
- [ModelComponentSystem](ModelComponentSystem.md): 
- [ParticleSystemComponent](ParticleSystemComponent.md): 
- [ParticleSystemComponentSystem](ParticleSystemComponentSystem.md): 
- [RenderComponent](RenderComponent.md): 
- [RenderComponentSystem](RenderComponentSystem.md): 
- [SpriteComponent](SpriteComponent.md): 
- [SpriteAnimationClip](SpriteAnimationClip.md): 
- [SpriteComponentSystem](SpriteComponentSystem.md): 
- [Picker](Picker.md): 
- [ContainerResource](ContainerResource.md): 
- [CubemapHandler](CubemapHandler.md): 
- [MaterialHandler](MaterialHandler.md): 
- [ModelHandler](ModelHandler.md): 
- [RenderHandler](RenderHandler.md): 
- [SceneHandler](SceneHandler.md): 
- [SpriteHandler](SpriteHandler.md): 
- [TextureAtlasHandler](TextureAtlasHandler.md): 
- [TextureHandler](TextureHandler.md): 
- [Lightmapper](Lightmapper.md): 
- [SceneRegistryItem](SceneRegistryItem.md): Item to be stored in the {@link SceneRegistry}.
- [SceneRegistry](SceneRegistry.md): 
- [BindBaseFormat](BindBaseFormat.md): 
- [BlendState](BlendState.md): BlendState is a descriptor that defines how output of fragment shader is written and blended into render target. A blend state can be set on a material using {@link Material#blendState}, or in some cases on the graphics device using {@link GraphicsDevice#setBlendState}. For the best performance, do not modify blend state after it has been created, but create multiple blend states and assign them to the material or graphics device as needed.
- [DepthState](DepthState.md): DepthState is a descriptor that defines how the depth value of the fragment is used by the rendering pipeline. A depth state can be set on a material using {@link Material#depthState}, or in some cases on the graphics device using {@link GraphicsDevice#setDepthState}. For the best performance, do not modify depth state after it has been created, but create multiple depth states and assign them to the material or graphics device as needed.
- [GraphicsDevice](GraphicsDevice.md): 
- [IndexBuffer](IndexBuffer.md): 
- [RenderTarget](RenderTarget.md): 
- [ScopeId](ScopeId.md): The scope for a variable.
- [ScopeSpace](ScopeSpace.md): The scope for variables.
- [Shader](Shader.md): 
- [StencilParameters](StencilParameters.md): Holds stencil test settings.
- [StorageBuffer](StorageBuffer.md): 
- [Texture](Texture.md): 
- [TransformFeedback](TransformFeedback.md): 
- [UniformFormat](UniformFormat.md): 
- [VertexBuffer](VertexBuffer.md): 
- [VertexFormat](VertexFormat.md): 
- [VertexIteratorAccessor](VertexIteratorAccessor.md): 
- [WebglGraphicsDevice](WebglGraphicsDevice.md): 
- [BatchGroup](BatchGroup.md): Holds mesh batching settings and a unique id. Created via {@link BatchManager#addGroup}.
- [BatchManager](BatchManager.md): 
- [Batch](Batch.md): 
- [LayerComposition](LayerComposition.md): 
- [FogParams](FogParams.md): Fog parameters.
- [BoxGeometry](BoxGeometry.md): A procedural box-shaped geometry. Typically, you would: 1. Create a BoxGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.BoxGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [CapsuleGeometry](CapsuleGeometry.md): A procedural capsule-shaped geometry. Typically, you would: 1. Create a CapsuleGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.CapsuleGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [ConeGeometry](ConeGeometry.md): A procedural cone-shaped geometry. Typically, you would: 1. Create a ConeGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.ConeGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [CylinderGeometry](CylinderGeometry.md): A procedural cylinder-shaped geometry. Typically, you would: 1. Create a CylinderGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.CylinderGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [DomeGeometry](DomeGeometry.md): A procedural dome-shaped geometry. Typically, you would: 1. Create a DomeGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.DomeGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [Geometry](Geometry.md): The Geometry class serves as a container for storing geometric information. It encapsulates data such as positions, normals, colors, and indices.
- [PlaneGeometry](PlaneGeometry.md): A procedural plane-shaped geometry. Typically, you would: 1. Create a PlaneGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.PlaneGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [SphereGeometry](SphereGeometry.md): A procedural sphere-shaped geometry. Typically, you would: 1. Create a SphereGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.SphereGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [TorusGeometry](TorusGeometry.md): A procedural torus-shaped geometry. Typically, you would: 1. Create a TorusGeometry instance. 2. Generate a {@link Mesh} from the geometry. 3. Create a {@link MeshInstance} referencing the mesh. 4. Create an {@link Entity} with a {@link RenderComponent} and assign the {@link MeshInstance} to it. 5. Add the entity to the {@link Scene}. ```javascript // Create a mesh instance const geometry = new pc.TorusGeometry(); const mesh = pc.Mesh.fromGeometry(app.graphicsDevice, geometry); const material = new pc.StandardMaterial(); const meshInstance = new pc.MeshInstance(mesh, material); // Create an entity const entity = new pc.Entity(); entity.addComponent('render', { meshInstances: [meshInstance] }); // Add the entity to the scene hierarchy app.scene.root.addChild(entity); ```
- [PostEffect](PostEffect.md): 
- [QuadRender](QuadRender.md): 
- [Layer](Layer.md): 
- [LightingParams](LightingParams.md): Lighting parameters, allow configuration of the global lighting parameters. For details see [Clustered Lighting](https://developer.playcanvas.com/user-manual/graphics/lighting/clustered-lighting/).
- [Material](Material.md): 
- [ShaderMaterial](ShaderMaterial.md): 
- [StandardMaterialOptions](StandardMaterialOptions.md): The standard material options define a set of options used to control the shader frontend shader generation, such as textures, tints and multipliers.
- [StandardMaterial](StandardMaterial.md): 
- [Mesh](Mesh.md): 
- [Model](Model.md): 
- [MorphInstance](MorphInstance.md): 
- [MorphTarget](MorphTarget.md): A Morph Target (also known as Blend Shape) contains deformation data to apply to existing mesh. Multiple morph targets can be blended together on a mesh. This is useful for effects that are hard to achieve with conventional animation and skinning.
- [Morph](Morph.md): 
- [ParticleMaterial](ParticleMaterial.md): 
- [Scene](Scene.md): 
- [LitShaderOptions](LitShaderOptions.md): 
- [ShaderChunkMap](ShaderChunkMap.md): A collection of shader chunks, used by {@link ShaderChunks}. This is a map of shader chunk names to their code.  As this class extends `Map`, it can be used as a `Map` as well in addition to custom functionality it provides.
- [ShaderChunks](ShaderChunks.md): 
- [SkinInstance](SkinInstance.md): 
- [Skin](Skin.md): 
- [Sky](Sky.md): 
- [Sprite](Sprite.md): 
- [TextureAtlas](TextureAtlas.md): 

## Animation

- [AnimBlendTree1D](AnimBlendTree1D.md): 
- [AnimBlendTreeCartesian2D](AnimBlendTreeCartesian2D.md): An AnimBlendTree that calculates its weights using a 2D Cartesian algorithm based on the thesis http://runevision.com/thesis/rune_skovbo_johansen_thesis.pdf Chapter 6 Section 3.
- [AnimBlendTreeDirectional2D](AnimBlendTreeDirectional2D.md): An AnimBlendTree that calculates its weights using a 2D directional algorithm based on the thesis http://runevision.com/thesis/rune_skovbo_johansen_thesis.pdf Chapter 6.
- [AnimBlendTreeDirect](AnimBlendTreeDirect.md): An AnimBlendTree that calculates normalized weight values based on the total weight.
- [AnimBlendTree](AnimBlendTree.md): 
- [AnimNode](AnimNode.md): 
- [AnimState](AnimState.md): 
- [AnimTransition](AnimTransition.md): AnimTransitions represent connections in the controllers state graph between AnimStates. During each frame, the controller tests to see if any of the AnimTransitions have the current AnimState as their source (from) state. If so and the AnimTransitions parameter based conditions are met, the controller will transition to the destination state.
- [AnimCurve](AnimCurve.md): Animation curve links an input data set to an output data set and defines the interpolation method to use.
- [AnimData](AnimData.md): Wraps a set of data used in animation.
- [AnimEvents](AnimEvents.md): AnimEvents stores a sorted array of animation events which should fire sequentially during the playback of an {@link AnimTrack}.
- [AnimTrack](AnimTrack.md): 
- [AnimStateGraph](AnimStateGraph.md): An asset resource which represents an anim state graph. It can be loaded into an anim component using the {@link AnimComponent#loadStateGraph} method. ## Usage Scripts can retrieve an AnimStateGraph instance from assets of type 'animstategraph'. An AnimStateGraph can then be loaded into an anim component as follows: ```javascript const animStateGraph = app.assets.get(ASSET_ID).resource; const entity = new pc.Entity(); entity.addComponent('anim'); entity.anim.loadStateGraph(animStateGraph); ```
- [AnimComponentLayer](AnimComponentLayer.md): 
- [AnimComponent](AnimComponent.md): The AnimComponent allows an {@link Entity} to playback animations on models and entity properties.
- [AnimComponentSystem](AnimComponentSystem.md): 
- [AnimationComponent](AnimationComponent.md): 
- [AnimationComponentSystem](AnimationComponentSystem.md): 
- [AnimationHandler](AnimationHandler.md): 
- [AnimationNode](AnimationNode.md): AnimationNode represents an array of keyframes that animate the transform of a {@link GraphNode} over time. Typically, an {@link Animation} maintains a collection of AnimationNodes, one for each GraphNode in a {@link Skeleton}.

## Asset

- [AssetListLoader](AssetListLoader.md): 
- [AssetReference](AssetReference.md): 
- [AssetRegistry](AssetRegistry.md): 
- [Asset](Asset.md): 
- [GSplatAssetLoader](GSplatAssetLoader.md): 
- [GSplatAssetLoaderBase](GSplatAssetLoaderBase.md): Base class for GSplat asset loaders. This provides the interface that all GSplat asset loaders must implement.

## Sound

- [AudioListenerComponent](AudioListenerComponent.md): The AudioListenerComponent enables an {@link Entity} to represent the point from where positional {@link SoundComponent}s are heard. This is typically the main camera Entity in your scene. And typically, you will only have one AudioListenerComponent in your scene. You should never need to use the AudioListenerComponent constructor directly. To add a AudioListenerComponent to an {@link Entity}, use {@link Entity#addComponent}: ```javascript const entity = new pc.Entity(); entity.addComponent('audiolistener'); ``` Relevant Engine API examples: - [Positional Sound](https://playcanvas.github.io/#/sound/positional)
- [AudioListenerComponentSystem](AudioListenerComponentSystem.md): 
- [SoundComponent](SoundComponent.md): 
- [SoundSlot](SoundSlot.md): 
- [SoundComponentSystem](SoundComponentSystem.md): 
- [AudioHandler](AudioHandler.md): 
- [SoundInstance](SoundInstance.md): 
- [SoundInstance3d](SoundInstance3d.md): 
- [SoundManager](SoundManager.md): List of Window events to listen when AudioContext needs to be unlocked. / The SoundManager is used to load and play audio. It also applies system-wide settings like global volume, suspend and resume.
- [Sound](Sound.md): Represents the raw audio data of playable sound. A Sound is the resource of an audio {@link Asset}. An audio asset can be assigned to a {@link SoundSlot} owned by a {@link SoundComponent}.

## User

- [ButtonComponent](ButtonComponent.md): 
- [ButtonComponentSystem](ButtonComponentSystem.md): 
- [ElementComponent](ElementComponent.md): 
- [ElementDragHelper](ElementDragHelper.md): 
- [ElementComponentSystem](ElementComponentSystem.md): 
- [LayoutChildComponent](LayoutChildComponent.md): A LayoutChildComponent enables the Entity to control the sizing applied to it by its parent {@link LayoutGroupComponent}.
- [LayoutChildComponentSystem](LayoutChildComponentSystem.md): 
- [LayoutGroupComponent](LayoutGroupComponent.md): 
- [LayoutGroupComponentSystem](LayoutGroupComponentSystem.md): 
- [ScreenComponent](ScreenComponent.md): 
- [ScreenComponentSystem](ScreenComponentSystem.md): 
- [ScrollViewComponent](ScrollViewComponent.md): 
- [ScrollViewComponentSystem](ScrollViewComponentSystem.md): 
- [ScrollbarComponent](ScrollbarComponent.md): 
- [ScrollbarComponentSystem](ScrollbarComponentSystem.md): 
- [Font](Font.md): 
- [FontHandler](FontHandler.md): 
- [ElementInputEvent](ElementInputEvent.md): 

## Physics

- [CollisionComponent](CollisionComponent.md): 
- [CollisionComponentSystem](CollisionComponentSystem.md): 
- [RigidBodyComponent](RigidBodyComponent.md): 
- [RaycastResult](RaycastResult.md): 

## Script

- [ScriptComponent](ScriptComponent.md): 
- [ScriptComponentSystem](ScriptComponentSystem.md): 
- [ScriptHandler](ScriptHandler.md): 
- [ScriptAttributes](ScriptAttributes.md): 
- [ScriptRegistry](ScriptRegistry.md): 
- [ScriptType](ScriptType.md): 

## XR

- [XrAnchor](XrAnchor.md): 
- [XrAnchors](XrAnchors.md): 
- [XrDomOverlay](XrDomOverlay.md): 
- [XrFinger](XrFinger.md): 
- [XrHand](XrHand.md): 
- [XrImageTracking](XrImageTracking.md): 
- [XrInputSource](XrInputSource.md): 
- [XrInput](XrInput.md): 
- [XrJoint](XrJoint.md): 
- [XrLightEstimation](XrLightEstimation.md): 
- [XrManager](XrManager.md): 
- [XrMeshDetection](XrMeshDetection.md): 
- [XrMesh](XrMesh.md): 
- [XrPlaneDetection](XrPlaneDetection.md): 
- [XrPlane](XrPlane.md): 
- [XrTrackedImage](XrTrackedImage.md): The tracked image interface that is created by the Image Tracking system and is provided as a list from {@link XrImageTracking#images}. It contains information about the tracking state as well as the position and rotation of the tracked image.
- [XrView](XrView.md): 
- [XrViews](XrViews.md): 

