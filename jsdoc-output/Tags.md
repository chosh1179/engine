# Tags

Tags is a powerful tag management system for categorizing and filtering objects in PlayCanvas applications. It provides an efficient way to attach string identifiers to objects and query them using logical operations. Tags are automatically available on {@link Asset}s and {@link Entity}s (see {@link Asset#tags} and {@link GraphNode#tags}). You can search for specific assets via {@link AssetRegistry#findByTag} and specific entities via {@link GraphNode#findByTag}.

## 메서드

### 생성자

Tags is a powerful tag management system for categorizing and filtering objects in PlayCanvas applications. It provides an efficient way to attach string identifiers to objects and query them using logical operations. Tags are automatically available on {@link Asset}s and {@link Entity}s (see {@link Asset#tags} and {@link GraphNode#tags}). You can search for specific assets via {@link AssetRegistry#findByTag} and specific entities via {@link GraphNode#findByTag}. / Fired for each individual tag that is added.

#### 매개변수

- `parent` (선택사항): `object` - Parent object who tags belong to.

#### 예제

```javascript
tags.on('add', (tag, parent) => {
console.log(`${tag} added to ${parent.name}`);
});
```

```javascript
tags.on('remove', (tag, parent) => {
console.log(`${tag} removed from ${parent.name}`);
});
```

```javascript
tags.on('change', (parent) => {
console.log(`Tags changed on ${parent.name}`);
});
```

### add()

Add a tag, duplicates are ignored. Can be array or comma separated arguments for multiple tags.

#### 매개변수

- `args`: `...*` - Name of a tag, or array of tags.

#### 반환

`boolean`: True if any tag were added.

#### 예제

```javascript
tags.add('level-1');
```

```javascript
tags.add('ui', 'settings');
```

```javascript
tags.add(['level-2', 'mob']);
```

### remove()

Remove tag.

#### 매개변수

- `args`: `...*` - Name of a tag or array of tags.

#### 반환

`boolean`: True if any tag were removed.

#### 예제

```javascript
tags.remove('level-1');
```

```javascript
tags.remove('ui', 'settings');
```

```javascript
tags.remove(['level-2', 'mob']);
```

### clear()

Remove all tags.

#### 예제

```javascript
tags.clear();
```

### has()

Check if tags satisfy filters. Filters can be provided by simple name of tag, as well as by array of tags. When an array is provided it will check if tags contain each tag within the array. If any of comma separated argument is satisfied, then it will return true. Any number of combinations are valid, and order is irrelevant.

#### 매개변수

- `query`: `...*` - Name of a tag or array of tags.

#### 반환

`boolean`: True if filters are satisfied.

#### 예제

```javascript
tags.has('player'); // player
```

```javascript
tags.has('mob', 'player'); // player OR mob
```

```javascript
tags.has(['level-1', 'mob']); // monster AND level-1
```

```javascript
tags.has(['ui', 'settings'], ['ui', 'levels']); // (ui AND settings) OR (ui AND levels)
```

### _has()

#### 매개변수

- `tags`: `string[]|string[][]` - Array of tags.

#### 반환

`boolean`: True if the supplied tags are present.

### list()

Returns immutable array of tags.

#### 반환

`string[]`: Copy of tags array.

### _processArguments()

#### 매개변수

- `args`: `Array` - Arguments to process.
- `flat` (선택사항): `boolean` - If true, will flatten array of tags. Defaults to false.

#### 반환

`string[]|string[][]`: Array of tags.

## 정적 속성

### EVENT_ADD

Tags is a powerful tag management system for categorizing and filtering objects in PlayCanvas applications. It provides an efficient way to attach string identifiers to objects and query them using logical operations. Tags are automatically available on {@link Asset}s and {@link Entity}s (see {@link Asset#tags} and {@link GraphNode#tags}). You can search for specific assets via {@link AssetRegistry#findByTag} and specific entities via {@link GraphNode#findByTag}. / Fired for each individual tag that is added.

### EVENT_REMOVE

Fired for each individual tag that is removed.

### EVENT_CHANGE

Fired when tags have been added or removed. It will fire once on bulk changes, while `add` and `remove` will fire on each tag operation.

