# URI

Create a URI object from constituent parts.

## 속성

### scheme

**타입:** `string`

Create a URI object from constituent parts.

### authority

**타입:** `string`

The authority. (e.g. `www.example.com`).

### path

**타입:** `string`

The path. (e.g. /users/example).

### query

**타입:** `string`

The query, the section after a ?. (e.g. search=value).

### fragment

**타입:** `string`

The fragment, the section after a #.

## 메서드

### 생성자

Create a URI object from constituent parts.

#### 매개변수

- `options`: `object` - Parts of the URI to build.
- `options.scheme` (선택사항): `string` - The URI scheme (e.g. http).
- `options.authority` (선택사항): `string` - The URI authority (e.g. `www.example.com`).
- `options.host` (선택사항): `string` - Combination of scheme and authority (e.g. `http://www.example.com`).
- `options.path` (선택사항): `string` - The URI path (e.g. /users/example).
- `options.hostpath` (선택사항): `string` - Combination of scheme, authority and path (e.g. `http://www.example.com/users/example`).
- `options.query` (선택사항): `string` - The query section, after the ?(e.g. `http://example.com?**key=value&another=123**`).
- `options.fragment` (선택사항): `string` - The fragment section, after the # (e.g. `http://example.com#**fragment/data**`).
- `uri`: `string` - URI string.

#### 반환

`string`: A URI string.

### toString()

Convert URI back to string.

#### 반환

`string`: The URI as a string.

### getQuery()

Returns the query parameters as an Object.

#### 반환

`object`: The URI's query parameters converted to an Object.

#### 예제

```javascript
const s = "http://example.com?a=1&b=2&c=3";
const uri = new pc.URI(s);
const q = uri.getQuery();
console.log(q.a); // logs "1"
console.log(q.b); // logs "2"
console.log(q.c); // logs "3"
```

### setQuery()

Set the query section of the URI from a Object.

#### 매개변수

- `params`: `object` - Key-Value pairs to encode into the query string.

#### 예제

```javascript
const s = "http://example.com";
const uri = new pc.URI(s);
uri.setQuery({
"a": 1,
"b": 2
});
console.log(uri.toString()); // logs "http://example.com?a=1&b=2
```

