# GSplatManager

## 속성

### device

**타입:** `GraphicsDevice`

### sorter

**타입:** `GSplatInfo[]`

An array of all splats managed by this manager.

### cameraNode

**타입:** `number`

The version of the splats that were returned sorted by the worker.

## 메서드

### add()

#### 매개변수

- `placement`: `GSplatPlacement` - The placement of the splat.

### remove()

Removes a splat from the manager.

#### 매개변수

- `placement`: `GSplatPlacement` - The placement of the splat.

### reconcile()

Reconciles the manager with the given placements. This is used to update the manager when the layer's placements have changed.

#### 매개변수

- `placements`: `GSplatPlacement[]` - The placements to reconcile with.

### updateSplatOrder()

Updates the order of splats based on their world matrix being updated, with splats that have changed within a time window going to the end.

#### 반환

`boolean`: True if any splat has changed and LOD needs to be re-calculated.

### assignLines()

Assigns lines to each splat based on the texture size.

#### 매개변수

- `splats`: `GSplatInfo[]` - The splats to assign lines to.
- `size`: `number` - The texture size.

