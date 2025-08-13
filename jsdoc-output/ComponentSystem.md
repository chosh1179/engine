# ComponentSystem

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application managing this system.

### addComponent()

Create new {@link Component} and component data instances and attach them to the entity.

#### 매개변수

- `entity`: `Entity` - The Entity to attach this component to.
- `data` (선택사항): `object` - The source data with which to create the component.

#### 반환

`Component`: Returns a Component of type defined by the component system.

#### 예제

```javascript
const entity = new pc.Entity(app);
app.systems.model.addComponent(entity, { type: 'box' });
// entity.model is now set to a pc.ModelComponent
```

### removeComponent()

Remove the {@link Component} from the entity and delete the associated component data.

#### 매개변수

- `entity`: `Entity` - The entity to remove the component from.

#### 예제

```javascript
app.systems.model.removeComponent(entity);
// entity.model === undefined
```

### cloneComponent()

Create a clone of component. This creates a copy of all component data variables.

#### 매개변수

- `entity`: `Entity` - The entity to clone the component from.
- `clone`: `Entity` - The entity to clone the component into.

#### 반환

`Component`: The newly cloned component.

### initializeComponentData()

Called during {@link ComponentSystem#addComponent} to initialize the component data in the store. This can be overridden by derived Component Systems and either called by the derived System or replaced entirely.

#### 매개변수

- `component`: `Component` - The component being initialized.
- `data`: `object` - The data block used to initialize the component.

### getPropertiesOfType()

Searches the component schema for properties that match the specified type.

#### 매개변수

- `type`: `string` - The type to search for.

#### 반환

`string[]|object[]`: An array of property descriptors matching the specified type.

