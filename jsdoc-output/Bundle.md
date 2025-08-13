# Bundle

Represents the resource of a Bundle Asset, which contains an index that maps URLs to DataViews.

## 메서드

### addFile()

Represents the resource of a Bundle Asset, which contains an index that maps URLs to DataViews.

#### 매개변수

- `url`: `string` - A url of a file.
- `data`: `DataView` - A DataView of a file.

#### 예제

```javascript
bundle.on("add", (url, data) => {
console.log("file added: " + url);
});
```

```javascript
bundle.on("load", () => {
console.log("All Bundle files has been loaded");
});
```

### has()

Returns true if the specified URL exists in the loaded bundle.

#### 매개변수

- `url`: `string` - The original file URL. Make sure you have called decodeURIComponent on

#### 반환

`boolean`: True of false.

### get()

Returns a DataView for the specified URL.

#### 매개변수

- `url`: `string` - The original file URL. Make sure you have called decodeURIComponent on

#### 반환

`DataView|null`: A DataView.

### destroy()

Destroys the bundle.

## 정적 속성

### EVENT_ADD

**타입:** `Map<string, DataView>`

Represents the resource of a Bundle Asset, which contains an index that maps URLs to DataViews.

### EVENT_LOAD

Fired when all files of a Bundle has been loaded.

