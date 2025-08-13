# Texture

**카테고리:** Graphics

## 속성

### name

**타입:** `string`

### _numLevelsRequested

**타입:** `number`

A render version used to track the last time the texture properties requiring bind group to be updated were changed.

## 메서드

### 생성자

#### 매개변수

- `graphicsDevice`: `GraphicsDevice` - The graphics device used to manage this texture.
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.name` (선택사항): `string` - The name of the texture. Defaults to null.
- `options.width` (선택사항): `number` - The width of the texture in pixels. Defaults to 4.
- `options.height` (선택사항): `number` - The height of the texture in pixels. Defaults to 4.
- `options.depth` (선택사항): `number` - The number of depth slices in a 3D texture.
- `options.format` (선택사항): `number` - The pixel format of the texture. Can be:
- `options.projection` (선택사항): `string` - The projection type of the texture, used when the
- `options.minFilter` (선택사항): `number` - The minification filter type to use. Defaults to
- `options.magFilter` (선택사항): `number` - The magnification filter type to use. Defaults to
- `options.anisotropy` (선택사항): `number` - The level of anisotropic filtering to use. Defaults
- `options.addressU` (선택사항): `number` - The repeat mode to use in the U direction. Defaults to
- `options.addressV` (선택사항): `number` - The repeat mode to use in the V direction. Defaults to
- `options.addressW` (선택사항): `number` - The repeat mode to use in the W direction. Defaults to
- `options.mipmaps` (선택사항): `boolean` - When enabled try to generate or use mipmaps for this
- `options.numLevels` (선택사항): `number` - Specifies the number of mip levels to generate. If not
- `options.cubemap` (선택사항): `boolean` - Specifies whether the texture is to be a cubemap.
- `options.arrayLength` (선택사항): `number` - Specifies whether the texture is to be a 2D texture array.
- `options.volume` (선택사항): `boolean` - Specifies whether the texture is to be a 3D volume.
- `options.type` (선택사항): `string` - Specifies the texture type.  Can be:
- `options.flipY` (선택사항): `boolean` - Specifies whether the texture should be flipped in the
- `options.premultiplyAlpha` (선택사항): `boolean` - If true, the alpha channel of the texture (if
- `options.compareOnRead` (선택사항): `boolean` - When enabled, and if texture format is
- `options.compareFunc` (선택사항): `number` - Comparison function when compareOnRead is enabled.
- `options.storage` (선택사항): `boolean` - Defines if texture can be used as a storage texture by

#### 예제

```javascript
// Create a 8x8x24-bit texture
const texture = new pc.Texture(graphicsDevice, {
width: 8,
height: 8,
format: pc.PIXELFORMAT_RGB8
});

// Fill the texture with a gradient
const pixels = texture.lock();
const count = 0;
for (let i = 0; i < 8; i++) {
for (let j = 0; j < 8; j++) {
pixels[count++] = i * 32;
pixels[count++] = j * 32;
pixels[count++] = 255;
}
}
texture.unlock();
```

### destroy()

Frees resources associated with this texture.

### resize()

Resizes the texture. This operation is supported for render target textures, and it resizes the allocated buffer used for rendering, not the existing content of the texture. It is also supported for textures with data provided via the {@link lock} method. After resizing, the appropriately sized data must be assigned by calling {@link lock} again.

#### 매개변수

- `width`: `number` - The new width of the texture.
- `height`: `number` - The new height of the texture.
- `depth` (선택사항): `number` - The new depth of the texture. Defaults to 1.

### loseContext()

Called when the rendering context was lost. It releases all context related resources.

### adjustVramSizeTracking()

Updates vram size tracking for the texture, size can be positive to add or negative to subtract

### lock()

Returns the current lock mode. One of: - {@link TEXTURELOCK_NONE} - {@link TEXTURELOCK_READ} - {@link TEXTURELOCK_WRITE}

#### 매개변수

- `options` (선택사항): `object` - Optional options object. Valid properties are as follows:
- `options.level` (선택사항): `number` - The mip level to lock with 0 being the top level. Defaults
- `options.face` (선택사항): `number` - If the texture is a cubemap, this is the index of the face
- `options.mode` (선택사항): `number` - The lock mode. Can be:

#### 반환

`Uint8Array|Uint16Array|Uint32Array|Float32Array`: A typed array containing the pixel data of

### setSource()

Set the pixel data of the texture from a canvas, image, video DOM element. If the texture is a cubemap, the supplied source must be an array of 6 canvases, images or videos.

#### 매개변수

- `source`: `HTMLCanvasElement|HTMLImageElement|HTMLVideoElement|HTMLCanvasElement[]|HTMLImageElement[]|HTMLVideoElement[]` - A
- `mipLevel` (선택사항): `number` - A non-negative integer specifying the image level of detail.

### getSource()

Get the pixel data of the texture. If this is a cubemap then an array of 6 images will be returned otherwise a single image.

#### 매개변수

- `mipLevel` (선택사항): `number` - A non-negative integer specifying the image level of detail.

#### 반환

`HTMLImageElement`: The source image of this texture. Can be null if source not

### unlock()

Unlocks the currently locked mip level and uploads it to VRAM.

### upload()

Forces a reupload of the textures pixel data to graphics memory. Ordinarily, this function is called by internally by {@link setSource} and {@link unlock}. However, it still needs to be called explicitly in the case where an HTMLVideoElement is set as the source of the texture.  Normally, this is done once every frame before video textured geometry is rendered.

### read()

Download the textures data from the graphics memory to the local memory. Note a public API yet, as not all options are implemented on all platforms.

#### 매개변수

- `x`: `number` - The left edge of the rectangle.
- `y`: `number` - The top edge of the rectangle.
- `width`: `number` - The width of the rectangle.
- `height`: `number` - The height of the rectangle.
- `options` (선택사항): `object` - Object for passing optional arguments.
- `options.renderTarget` (선택사항): `RenderTarget` - The render target using the texture as a color
- `options.mipLevel` (선택사항): `number` - The mip level to download. Defaults to 0.
- `options.face` (선택사항): `number` - The face to download. Defaults to 0.
- `options.data` (선택사항): `Uint8Array|Uint16Array|Uint32Array|Float32Array` - The data buffer to
- `options.immediate` (선택사항): `boolean` - If true, the read operation will be executed as soon as

#### 반환

`Promise<Uint8Array|Uint16Array|Uint32Array|Float32Array>`: A promise that resolves

### write()

Upload texture data asynchronously to the GPU.

#### 매개변수

- `x`: `number` - The left edge of the rectangle.
- `y`: `number` - The top edge of the rectangle.
- `width`: `number` - The width of the rectangle.
- `height`: `number` - The height of the rectangle.
- `data`: `Uint8Array|Uint16Array|Uint32Array|Float32Array` - The pixel data to upload. This should be a typed array.

#### 반환

`Promise<void>`: A promise that resolves when the upload is complete.

