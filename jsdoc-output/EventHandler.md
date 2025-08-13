# EventHandler

## 메서드

### initEventHandler()

#### 매개변수

- `arg1` (선택사항): `any` - First argument that is passed from caller.
- `arg2` (선택사항): `any` - Second argument that is passed from caller.
- `arg3` (선택사항): `any` - Third argument that is passed from caller.
- `arg4` (선택사항): `any` - Fourth argument that is passed from caller.
- `arg5` (선택사항): `any` - Fifth argument that is passed from caller.
- `arg6` (선택사항): `any` - Sixth argument that is passed from caller.
- `arg7` (선택사항): `any` - Seventh argument that is passed from caller.
- `arg8` (선택사항): `any` - Eighth argument that is passed from caller.

#### 반환

`void`: */

### _addCallback()

Registers a new event handler.

#### 매개변수

- `name`: `string` - Name of the event to bind the callback to.
- `callback`: `HandleEventCallback` - Function that is called when event is fired. Note
- `scope`: `object` - Object to use as 'this' when the event is fired, defaults to
- `once`: `boolean` - If true, the callback will be unbound after being fired once.

#### 반환

`EventHandle`: Created {@link EventHandle}.

### on()

Attach an event handler to an event.

#### 매개변수

- `name`: `string` - Name of the event to bind the callback to.
- `callback`: `HandleEventCallback` - Function that is called when event is fired. Note
- `scope` (선택사항): `object` - Object to use as 'this' when the event is fired, defaults to

#### 반환

`EventHandle`: Can be used for removing event in the future.

#### 예제

```javascript
obj.on('test', (a, b) => {
console.log(a + b);
});
obj.fire('test', 1, 2); // prints 3 to the console
```

```javascript
const evt = obj.on('test', (a, b) => {
console.log(a + b);
});
// some time later
evt.off();
```

### once()

Attach an event handler to an event. This handler will be removed after being fired once.

#### 매개변수

- `name`: `string` - Name of the event to bind the callback to.
- `callback`: `HandleEventCallback` - Function that is called when event is fired. Note
- `scope` (선택사항): `object` - Object to use as 'this' when the event is fired, defaults to

#### 반환

`EventHandle`: - can be used for removing event in the future.

#### 예제

```javascript
obj.once('test', (a, b) => {
console.log(a + b);
});
obj.fire('test', 1, 2); // prints 3 to the console
obj.fire('test', 1, 2); // not going to get handled
```

### off()

Detach an event handler from an event. If callback is not provided then all callbacks are unbound from the event, if scope is not provided then all events with the callback will be unbound.

#### 매개변수

- `name` (선택사항): `string` - Name of the event to unbind.
- `callback` (선택사항): `HandleEventCallback` - Function to be unbound.
- `scope` (선택사항): `object` - Scope that was used as the this when the event is fired.

#### 반환

`EventHandler`: Self for chaining.

#### 예제

```javascript
const handler = () => {};
obj.on('test', handler);

obj.off(); // Removes all events
obj.off('test'); // Removes all events called 'test'
obj.off('test', handler); // Removes all handler functions, called 'test'
obj.off('test', handler, this); // Removes all handler functions, called 'test' with scope this
```

### offByHandle()

Detach an event handler from an event using EventHandle instance. More optimal remove as it does not have to scan callbacks array.

#### 매개변수

- `handle`: `EventHandle` - Handle of event.

### fire()

Fire an event, all additional arguments are passed on to the event listener.

#### 매개변수

- `name`: `string` - Name of event to fire.
- `arg1` (선택사항): `any` - First argument that is passed to the event handler.
- `arg2` (선택사항): `any` - Second argument that is passed to the event handler.
- `arg3` (선택사항): `any` - Third argument that is passed to the event handler.
- `arg4` (선택사항): `any` - Fourth argument that is passed to the event handler.
- `arg5` (선택사항): `any` - Fifth argument that is passed to the event handler.
- `arg6` (선택사항): `any` - Sixth argument that is passed to the event handler.
- `arg7` (선택사항): `any` - Seventh argument that is passed to the event handler.
- `arg8` (선택사항): `any` - Eighth argument that is passed to the event handler.

#### 반환

`EventHandler`: Self for chaining.

#### 예제

```javascript
obj.fire('test', 'This is the message');
```

### hasEvent()

Test if there are any handlers bound to an event name.

#### 매개변수

- `name`: `string` - The name of the event to test.

#### 반환

`boolean`: True if the object has handlers bound to the specified event name.

#### 예제

```javascript
obj.on('test', () => {}); // bind an event to 'test'
obj.hasEvent('test'); // returns true
obj.hasEvent('hello'); // returns false
```

