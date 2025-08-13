# Http

## 메서드

### get()

#### 매개변수

- `err`: `number|string|Error|null` - The error code, message, or exception in the case where
- `response` (선택사항): `any` - The response data if no errors were encountered. Format depends on
- `url`: `string` - The URL to make the request to.
- `options`: `object` - Additional options.
- `options.headers` (선택사항): `Object<string, string>` - HTTP headers to add to the request.
- `options.async` (선택사항): `boolean` - Make the request asynchronously. Defaults to true.
- `options.cache` (선택사항): `boolean` - If false, then add a timestamp to the request to prevent caching.
- `options.withCredentials` (선택사항): `boolean` - Send cookies with this request. Defaults to false.
- `options.responseType` (선택사항): `string` - Override the response type.
- `options.postdata` (선택사항): `Document|object` - Data to send in the body of the request.
- `options.retry` (선택사항): `boolean` - If true then if the request fails it will be retried with an exponential backoff.
- `options.maxRetries` (선택사항): `number` - If options.retry is true this specifies the maximum number of retries. Defaults to 5.
- `options.maxRetryDelay` (선택사항): `number` - If options.retry is true this specifies the maximum amount of time to wait between retries in milliseconds. Defaults to 5000.
- `options.progress` (선택사항): `EventHandler` - Object to use for firing progress events.
- `callback`: `HttpResponseCallback` - The callback used when the response has returned. Passed (err, data)

#### 반환

`void`: */

#### 예제

```javascript
pc.http.get("http://example.com/", {
"retry": true,
"maxRetries": 5
}, (err, response) => {
console.log(response);
});
```

### post()

Perform an HTTP POST request to the given url with additional options such as headers, retries, credentials, etc.

#### 매개변수

- `url`: `string` - The URL to make the request to.
- `data`: `object` - Data to send in the body of the request.
- `options`: `object` - Additional options.
- `options.headers` (선택사항): `Object<string, string>` - HTTP headers to add to the request.
- `options.async` (선택사항): `boolean` - Make the request asynchronously. Defaults to true.
- `options.cache` (선택사항): `boolean` - If false, then add a timestamp to the request to prevent caching.
- `options.withCredentials` (선택사항): `boolean` - Send cookies with this request. Defaults to false.
- `options.responseType` (선택사항): `string` - Override the response type.
- `options.retry` (선택사항): `boolean` - If true then if the request fails it will be retried with an exponential backoff.
- `options.maxRetries` (선택사항): `number` - If options.retry is true this specifies the maximum
- `options.maxRetryDelay` (선택사항): `number` - If options.retry is true this specifies the
- `callback`: `HttpResponseCallback` - The callback used when the response has returned.

#### 반환

`XMLHttpRequest`: The request object.

#### 예제

```javascript
pc.http.post("http://example.com/", {
"name": "Alex"
}, {
"retry": true,
"maxRetries": 5
}, (err, response) => {
console.log(response);
});
```

### put()

Perform an HTTP PUT request to the given url with additional options such as headers, retries, credentials, etc.

#### 매개변수

- `url`: `string` - The URL to make the request to.
- `data`: `Document|object` - Data to send in the body of the request. Some content types
- `options`: `object` - Additional options.
- `options.headers` (선택사항): `Object<string, string>` - HTTP headers to add to the request.
- `options.async` (선택사항): `boolean` - Make the request asynchronously. Defaults to true.
- `options.cache` (선택사항): `boolean` - If false, then add a timestamp to the request to prevent caching.
- `options.withCredentials` (선택사항): `boolean` - Send cookies with this request. Defaults to false.
- `options.responseType` (선택사항): `string` - Override the response type.
- `options.retry` (선택사항): `boolean` - If true then if the request fails it will be retried with
- `options.maxRetries` (선택사항): `number` - If options.retry is true this specifies the maximum
- `options.maxRetryDelay` (선택사항): `number` - If options.retry is true this specifies the
- `callback`: `HttpResponseCallback` - The callback used when the response has returned.

#### 반환

`XMLHttpRequest`: The request object.

#### 예제

```javascript
pc.http.put("http://example.com/", {
"name": "Alex"
}, {
"retry": true,
"maxRetries": 5
}, (err, response) => {
console.log(response);
});
```

### del()

Perform an HTTP DELETE request to the given url with additional options such as headers, retries, credentials, etc.

#### 매개변수

- `url`: `string` - The URL to make the request to.
- `options`: `object` - Additional options.
- `options.headers` (선택사항): `Object<string, string>` - HTTP headers to add to the request.
- `options.async` (선택사항): `boolean` - Make the request asynchronously. Defaults to true.
- `options.cache` (선택사항): `boolean` - If false, then add a timestamp to the request to prevent caching.
- `options.withCredentials` (선택사항): `boolean` - Send cookies with this request. Defaults to false.
- `options.responseType` (선택사항): `string` - Override the response type.
- `options.postdata` (선택사항): `Document|object` - Data to send in the body of the request.
- `options.retry` (선택사항): `boolean` - If true then if the request fails it will be retried with
- `options.maxRetries` (선택사항): `number` - If options.retry is true this specifies the maximum
- `options.maxRetryDelay` (선택사항): `number` - If options.retry is true this specifies the
- `callback`: `HttpResponseCallback` - The callback used when the response has returned.

#### 반환

`XMLHttpRequest`: The request object.

#### 예제

```javascript
pc.http.del("http://example.com/", {
"retry": true,
"maxRetries": 5
}, (err, response) => {
console.log(response);
});
```

### request()

Make a general purpose HTTP request with additional options such as headers, retries, credentials, etc.

#### 매개변수

- `method`: `string` - The HTTP method "GET", "POST", "PUT", "DELETE".
- `url`: `string` - The url to make the request to.
- `options`: `object` - Additional options.
- `options.headers` (선택사항): `Object<string, string>` - HTTP headers to add to the request.
- `options.async` (선택사항): `boolean` - Make the request asynchronously. Defaults to true.
- `options.cache` (선택사항): `boolean` - If false, then add a timestamp to the request to prevent caching.
- `options.withCredentials` (선택사항): `boolean` - Send cookies with this request. Defaults to false.
- `options.retry` (선택사항): `boolean` - If true then if the request fails it will be retried with
- `options.maxRetries` (선택사항): `number` - If options.retry is true this specifies the maximum
- `options.maxRetryDelay` (선택사항): `number` - If options.retry is true this specifies the
- `options.responseType` (선택사항): `string` - Override the response type.
- `options.postdata` (선택사항): `Document|object` - Data to send in the body of the request.
- `callback`: `HttpResponseCallback` - The callback used when the response has returned.

#### 반환

`XMLHttpRequest`: The request object.

#### 예제

```javascript
pc.http.request("get", "http://example.com/", {
"retry": true,
"maxRetries": 5
}, (err, response) => {
console.log(response);
});
```

