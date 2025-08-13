# AnimationComponentSystem

**카테고리:** Animation

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application managing this system.

### initializeComponentData()

Called during {@link ComponentSystem#addComponent} to initialize the component data in the store. This can be overridden by derived Component Systems and either called by the derived System or replaced entirely.

#### 매개변수

- `component`: `AnimationComponent` - The component being initialized.
- `data`: `object` - The data block used to initialize the component.

### cloneComponent()

Create a clone of component. This creates a copy of all component data variables.

#### 매개변수

- `entity`: `Entity` - The entity to clone the component from.
- `clone`: `Entity` - The entity to clone the component into.

#### 반환

`AnimationComponent`: The newly cloned component.

### onBeforeRemove()

#### 매개변수

- `entity`: `Entity` - The entity having its component removed.
- `component`: `AnimationComponent` - The component being removed.

### onUpdate()

#### 매개변수

- `dt`: `number` - The time delta since the last frame.

