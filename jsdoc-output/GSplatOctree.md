# GSplatOctree

## 속성

### nodes

**타입:** `GSplatOctreeNode[]`

### files

**타입:** `string[]`

### assetFileUrl

**타입:** `string`

The file URL of the container asset, used as the base for resolving relative URLs.

## 메서드

### 생성자

#### 매개변수

- `assetFileUrl`: `string` - The file URL of the container asset.
- `data`: `Object` - The parsed JSON data containing files and nodes.

### ensureFileResource()

Ensures a file resource is loaded and available. This function: - Starts loading if not already started - Checks if loading completed and stores the resource if available

#### 매개변수

- `url`: `string` - The url of the file.
- `assetLoader`: `GSplatAssetLoaderBase` - The asset loader.

