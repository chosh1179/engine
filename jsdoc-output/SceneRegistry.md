# SceneRegistry

**카테고리:** Graphics

## 속성

### _app

**타입:** `AppBase`

## 메서드

### 생성자

#### 매개변수

- `err`: `string|null` - The error message in the case where the loading or parsing fails.
- `entity` (선택사항): `Entity` - The loaded root entity if no errors were encountered.
- `err`: `string|null` - The error message in the case where the loading or parsing fails.
- `err`: `string|null` - The error message in the case where the loading or parsing fails.
- `entity` (선택사항): `Entity` - The loaded root entity if no errors were encountered.
- `err`: `string|null` - The error message in the case where the loading or parsing fails.
- `entity` (선택사항): `Entity` - The loaded root entity if no errors were encountered.
- `err`: `string|null` - The error message in the case where the loading or parsing fails.
- `sceneItem` (선택사항): `SceneRegistryItem` - The scene registry item if no errors were encountered.
- `app`: `AppBase` - The application.

#### 반환

`void`: */

### list()

Return the list of scene.

#### 반환

`SceneRegistryItem[]`: All items in the registry.

### add()

Add a new item to the scene registry.

#### 매개변수

- `name`: `string` - The name of the scene.
- `url`: `string` - The url of the scene file.

#### 반환

`boolean`: Returns true if the scene was successfully added to the registry, false otherwise.

### find()

Find a Scene by name and return the {@link SceneRegistryItem}.

#### 매개변수

- `name`: `string` - The name of the scene.

#### 반환

`SceneRegistryItem|null`: The stored data about a scene or null if no scene with

### findByUrl()

Find a scene by the URL and return the {@link SceneRegistryItem}.

#### 매개변수

- `url`: `string` - The URL to search by.

#### 반환

`SceneRegistryItem|null`: The stored data about a scene or null if no scene with

### remove()

Remove an item from the scene registry.

#### 매개변수

- `name`: `string` - The name of the scene.

### _loadSceneData()

Private function to load scene data with the option to cache. This allows us to retain expected behavior of loadSceneSettings and loadSceneHierarchy where they don't store loaded data which may be undesired behavior with projects that have many scenes.

#### 매개변수

- `sceneItem`: `SceneRegistryItem | string` - The scene item (which can be found with
- `storeInCache`: `boolean` - Whether to store the loaded data in the scene item.
- `callback`: `LoadSceneDataCallback` - The function to call after loading,

### loadSceneData()

Loads and stores the scene data to reduce the number of the network requests when the same scenes are loaded multiple times. Can also be used to load data before calling {@link SceneRegistry#loadSceneHierarchy} and {@link SceneRegistry#loadSceneSettings} to make scene loading quicker for the user.

#### 매개변수

- `sceneItem`: `SceneRegistryItem | string` - The scene item (which can be found with
- `callback`: `LoadSceneDataCallback` - The function to call after loading,

#### 예제

```javascript
const sceneItem = app.scenes.find("Scene Name");
app.scenes.loadSceneData(sceneItem, (err, sceneItem) => {
if (err) {
// error
}
});
```

### unloadSceneData()

Unloads scene data that has been loaded previously using {@link SceneRegistry#loadSceneData}.

#### 매개변수

- `sceneItem`: `SceneRegistryItem | string` - The scene item (which can be found with

#### 예제

```javascript
const sceneItem = app.scenes.find("Scene Name");
app.scenes.unloadSceneData(sceneItem);
```

### loadSceneHierarchy()

Load a scene file, create and initialize the Entity hierarchy and add the hierarchy to the application root Entity.

#### 매개변수

- `sceneItem`: `SceneRegistryItem | string` - The scene item (which can be found with
- `callback`: `LoadHierarchyCallback` - The function to call after loading,

#### 예제

```javascript
const sceneItem = app.scenes.find("Scene Name");
app.scenes.loadSceneHierarchy(sceneItem, (err, entity) => {
if (!err) {
const e = app.root.find("My New Entity");
} else {
// error
}
});
```

### loadSceneSettings()

Load a scene file and apply the scene settings to the current scene.

#### 매개변수

- `sceneItem`: `SceneRegistryItem | string` - The scene item (which can be found with
- `callback`: `LoadSettingsCallback` - The function called after the settings

#### 예제

```javascript
const sceneItem = app.scenes.find("Scene Name");
app.scenes.loadSceneSettings(sceneItem, (err) => {
if (!err) {
// success
} else {
// error
}
});
```

### changeScene()

Change to a new scene. Calling this function will load the scene data, delete all entities and graph nodes under `app.root` and load the scene settings and hierarchy.

#### 매개변수

- `sceneItem`: `SceneRegistryItem | string` - The scene item (which can be found with
- `callback` (선택사항): `ChangeSceneCallback` - The function to call after loading,

#### 예제

```javascript
app.scenes.changeScene("Scene Name", (err, entity) => {
if (!err) {
// success
} else {
// error
}
});
```

### loadScene()

Load the scene hierarchy and scene settings. This is an internal method used by the {@link AppBase}.

#### 매개변수

- `url`: `string` - The URL of the scene file.
- `callback`: `LoadSceneCallback` - The function called after the settings are

