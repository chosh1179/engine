# AnimComponent

**카테고리:** Animation

The AnimComponent allows an {@link Entity} to playback animations on models and entity properties.

## 메서드

### addLayer()

The AnimComponent allows an {@link Entity} to playback animations on models and entity properties.

#### 매개변수

- `name`: `string` - The name of the layer to create.
- `weight` (선택사항): `number` - The blending weight of the layer. Defaults to 1.
- `mask` (선택사항): `object[]` - A list of paths to bones in the model which should be animated in
- `blendType` (선택사항): `string` - Defines how properties animated by this layer blend with

#### 반환

`AnimComponentLayer`: The created anim component layer.

### loadStateGraph()

Initializes component animation controllers using the provided state graph.

#### 매개변수

- `stateGraph`: `object` - The state graph asset to load into the component. Contains the

#### 예제

```javascript
entity.anim.loadStateGraph({
"layers": [
{
"name": layerName,
"states": [
{
"name": "START",
"speed": 1
},
{
"name": "Initial State",
"speed": speed,
"loop": loop,
"defaultState": true
}
],
"transitions": [
{
"from": "START",
"to": "Initial State"
}
]
}
],
"parameters": {}
});
```

### removeStateGraph()

Removes all layers from the anim component.

### reset()

Reset all of the components layers and parameters to their initial states. If a layer was playing before it will continue playing.

### rebind()

Rebind all of the components layers.

### findAnimationLayer()

Finds an {@link AnimComponentLayer} in this component.

#### 매개변수

- `name`: `string` - The name of the anim component layer to find.

#### 반환

`AnimComponentLayer`: Layer.

### assignAnimation()

Associates an animation with a state or blend tree node in the loaded state graph. If all states are linked and the {@link activate} value was set to true then the component will begin playing. If no state graph is loaded, a default state graph will be created with a single state based on the provided nodePath parameter.

#### 매개변수

- `nodePath`: `string` - Either the state name or the path to a blend tree node that this
- `animTrack`: `AnimTrack` - The animation track that will be assigned to this state and
- `layerName` (선택사항): `string` - The name of the anim component layer to update. If omitted the
- `speed` (선택사항): `number` - Update the speed of the state you are assigning an animation to.
- `loop` (선택사항): `boolean` - Update the loop property of the state you are assigning an

### removeNodeAnimations()

Removes animations from a node in the loaded state graph.

#### 매개변수

- `nodeName`: `string` - The name of the node that should have its animation tracks removed.
- `layerName` (선택사항): `string` - The name of the anim component layer to update. If omitted the

### getFloat()

Returns the parameter object for the specified parameter name. This function is anonymous so that it can be passed to the AnimController while still being called in the scope of the AnimComponent.

#### 매개변수

- `name`: `string` - The name of the parameter to return the value of.
- `name`: `string` - The name of the trigger to set as consumed.
- `name`: `string` - The name of the float to return the value of.

#### 반환

`object`: The parameter object.

### setFloat()

Sets the value of a float parameter that was defined in the animation components state graph.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `value`: `number` - The new float value to set this parameter to.

### getInteger()

Returns an integer parameter value by name.

#### 매개변수

- `name`: `string` - The name of the integer to return the value of.

#### 반환

`number`: An integer.

### setInteger()

Sets the value of an integer parameter that was defined in the animation components state graph.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `value`: `number` - The new integer value to set this parameter to.

### getBoolean()

Returns a boolean parameter value by name.

#### 매개변수

- `name`: `string` - The name of the boolean to return the value of.

#### 반환

`boolean`: A boolean.

### setBoolean()

Sets the value of a boolean parameter that was defined in the animation components state graph.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `value`: `boolean` - The new boolean value to set this parameter to.

### getTrigger()

Returns a trigger parameter value by name.

#### 매개변수

- `name`: `string` - The name of the trigger to return the value of.

#### 반환

`boolean`: A boolean.

### setTrigger()

Sets the value of a trigger parameter that was defined in the animation components state graph to true.

#### 매개변수

- `name`: `string` - The name of the parameter to set.
- `singleFrame` (선택사항): `boolean` - If true, this trigger will be set back to false at the end

### resetTrigger()

Resets the value of a trigger parameter that was defined in the animation components state graph to false.

#### 매개변수

- `name`: `string` - The name of the parameter to set.

