# CanvasFont

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The application.
- `options`: `object` - The font options.
- `options.fontName` (선택사항): `string` - The name of the font. CSS font names are supported.
- `options.fontWeight` (선택사항): `string` - The weight of the font, e.g. 'normal', 'bold'.
- `options.fontSize` (선택사항): `number` - The font size in pixels. Defaults to 32.
- `options.color` (선택사항): `Color` - The font color.Defaults to white.
- `options.width` (선택사항): `number` - The width of each texture atlas. Defaults to 512.
- `options.height` (선택사항): `number` - The height of each texture atlas. Defaults to 512.
- `options.padding` (선택사항): `number` - Amount of glyph padding in pixels that is added to each

### createTextures()

Render the necessary textures for all characters in a string to be used for the canvas font.

#### 매개변수

- `text`: `string` - The list of characters to render into the texture atlas.

### updateTextures()

Update the list of characters to include in the atlas to include those provided and re-render the texture atlas to include all the characters that have been supplied so far.

#### 매개변수

- `text`: `string` - The list of characters to add to the texture atlas.

### destroy()

Destroys the font. This also destroys the textures owned by the font.

### _colorToRgbString()

#### 매개변수

- `color`: `Color` - The color to covert.
- `alpha`: `boolean` - Whether to include the alpha channel.

#### 반환

`string`: The hex string for the color.

### renderCharacter()

#### 매개변수

- `context`: `CanvasRenderingContext2D` - The canvas 2D context.
- `char`: `string` - The character to render.
- `x`: `number` - The x position to render the character at.
- `y`: `number` - The y position to render the character at.
- `color`: `string` - The color to render the character in.

### _getAtlas()

Return the atlas at the specified index.

#### 매개변수

- `index`: `number` - The atlas index

### _renderAtlas()

Renders an array of characters into one or more textures atlases.

#### 매개변수

- `charsArray`: `string[]` - The list of characters to render.

### _createJson()

#### 매개변수

- `chars`: `string[]` - A list of characters.
- `fontName`: `string` - The font name.
- `width`: `number` - The width of the texture atlas.
- `height`: `number` - The height of the texture atlas.

#### 반환

`object`: The font JSON object.

### _addChar()

#### 매개변수

- `json`: `object` - Font data.
- `char`: `string` - The character to add.
- `charCode`: `number` - The code point number of the character to add.
- `x`: `number` - The x position of the character.
- `y`: `number` - The y position of the character.
- `w`: `number` - The width of the character.
- `h`: `number` - The height of the character.
- `xoffset`: `number` - The x offset of the character.
- `yoffset`: `number` - The y offset of the character.
- `xadvance`: `number` - The x advance of the character.
- `mapNum`: `number` - The map number of the character.
- `mapW`: `number` - The width of the map.
- `mapH`: `number` - The height of the map.

### _normalizeCharsSet()

Take a unicode string and produce the set of characters used to create that string. e.g. "abcabcabc" -> ['a', 'b', 'c']

#### 매개변수

- `text`: `string` - The unicode string to process.

#### 반환

`string[]`: The set of characters used to create the string.

### _getTextMetrics()

Calculate some metrics that aren't available via the browser API, notably character height and descent size.

#### 매개변수

- `text`: `string` - The text to measure.

