# DepthState

**카테고리:** Graphics

DepthState is a descriptor that defines how the depth value of the fragment is used by the rendering pipeline. A depth state can be set on a material using {@link Material#depthState}, or in some cases on the graphics device using {@link GraphicsDevice#setDepthState}. For the best performance, do not modify depth state after it has been created, but create multiple depth states and assign them to the material or graphics device as needed.

## 메서드

### 생성자

DepthState is a descriptor that defines how the depth value of the fragment is used by the rendering pipeline. A depth state can be set on a material using {@link Material#depthState}, or in some cases on the graphics device using {@link GraphicsDevice#setDepthState}. For the best performance, do not modify depth state after it has been created, but create multiple depth states and assign them to the material or graphics device as needed.

#### 매개변수

- `func`: `number` - Controls how the depth of the fragment is compared against the
- `write`: `boolean` - If true, depth values are written to the depth buffer of the

### copy()

Sets whether depth testing is performed. If true, a shader fragment is only written to the current render target if it passes the depth test. If false, it is written regardless of what is in the depth buffer. Note that when depth testing is disabled, writes to the depth buffer are also disabled. Defaults to true.

#### 매개변수

- `rhs`: `DepthState` - A depth state to copy from.

#### 반환

`DepthState`: Self for chaining.

### clone()

Returns an identical copy of the specified depth state.

#### 반환

`this`: The result of the cloning.

### equals()

Reports whether two DepthStates are equal.

#### 매개변수

- `rhs`: `DepthState` - The depth state to compare to.

#### 반환

`boolean`: True if the depth states are equal and false otherwise.

## 정적 속성

### DEFAULT

**타입:** `number`

**읽기 전용**

DepthState is a descriptor that defines how the depth value of the fragment is used by the rendering pipeline. A depth state can be set on a material using {@link Material#depthState}, or in some cases on the graphics device using {@link GraphicsDevice#setDepthState}. For the best performance, do not modify depth state after it has been created, but create multiple depth states and assign them to the material or graphics device as needed.

### NODEPTH

**타입:** `DepthState`

**읽기 전용**

A depth state that always passes the fragment but does not write depth to the depth buffer.

### WRITEDEPTH

**타입:** `DepthState`

**읽기 전용**

A depth state that always passes the fragment and writes depth to the depth buffer.

