# ParticleSystemComponent

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `system`: `ParticleSystemComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity this Component is attached to.

### _setValue()

### reset()

Resets particle state, doesn't affect playing.

### stop()

Disables the emission of new particles, lets existing to finish their simulation.

### pause()

Freezes the simulation.

### unpause()

Unfreezes the simulation.

### play()

Enables/unfreezes the simulation.

### isPlaying()

Checks if simulation is in progress.

#### 반환

`boolean`: True if the particle system is currently playing and false otherwise.

### setInTools()

Called by the Editor when the component is selected, to allow custom in Editor behavior.

### rebuild()

Rebuilds all data used by this particle system.

