# BlendState

**카테고리:** Graphics

BlendState is a descriptor that defines how output of fragment shader is written and blended into render target. A blend state can be set on a material using {@link Material#blendState}, or in some cases on the graphics device using {@link GraphicsDevice#setBlendState}. For the best performance, do not modify blend state after it has been created, but create multiple blend states and assign them to the material or graphics device as needed.

## 메서드

### 생성자

BlendState is a descriptor that defines how output of fragment shader is written and blended into render target. A blend state can be set on a material using {@link Material#blendState}, or in some cases on the graphics device using {@link GraphicsDevice#setBlendState}. For the best performance, do not modify blend state after it has been created, but create multiple blend states and assign them to the material or graphics device as needed.

#### 매개변수

- `blend` (선택사항): `boolean` - Enables or disables blending. Defaults to false.
- `colorOp` (선택사항): `number` - Configures color blending operation. Defaults to
- `colorSrcFactor` (선택사항): `number` - Configures source color blending factor. Defaults to
- `colorDstFactor` (선택사항): `number` - Configures destination color blending factor. Defaults to
- `alphaOp` (선택사항): `number` - Configures alpha blending operation. Defaults to
- `alphaSrcFactor` (선택사항): `number` - Configures source alpha blending factor. Defaults to
- `alphaDstFactor` (선택사항): `number` - Configures destination alpha blending factor. Defaults to
- `redWrite` (선택사항): `boolean` - True to enable writing of the red channel and false otherwise.
- `greenWrite` (선택사항): `boolean` - True to enable writing of the green channel and false
- `blueWrite` (선택사항): `boolean` - True to enable writing of the blue channel and false otherwise.
- `alphaWrite` (선택사항): `boolean` - True to enable writing of the alpha channel and false

### copy()

Sets whether blending is enabled.

#### 매개변수

- `rhs`: `BlendState` - A blend state to copy from.

#### 반환

`BlendState`: Self for chaining.

### clone()

Returns an identical copy of the specified blend state.

#### 반환

`this`: The result of the cloning.

### equals()

Reports whether two BlendStates are equal.

#### 매개변수

- `rhs`: `BlendState` - The blend state to compare to.

#### 반환

`boolean`: True if the blend states are equal and false otherwise.

## 정적 속성

### NOBLEND

**타입:** `boolean`

**읽기 전용**

BlendState is a descriptor that defines how output of fragment shader is written and blended into render target. A blend state can be set on a material using {@link Material#blendState}, or in some cases on the graphics device using {@link GraphicsDevice#setBlendState}. For the best performance, do not modify blend state after it has been created, but create multiple blend states and assign them to the material or graphics device as needed.

### NOWRITE

**타입:** `BlendState`

**읽기 전용**

A blend state that does not write to color channels.

### ALPHABLEND

**타입:** `BlendState`

**읽기 전용**

A blend state that does simple translucency using alpha channel.

### ADDBLEND

**타입:** `BlendState`

**읽기 전용**

A blend state that does simple additive blending.

