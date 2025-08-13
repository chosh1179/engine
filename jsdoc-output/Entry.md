# Entry

An entry in the RefCountedKeyCache cache, which wraps the object with a reference count.

## 메서드

### destroy()

An entry in the RefCountedKeyCache cache, which wraps the object with a reference count. / Class implementing reference counting cache for objects accessed by a key. Reference counting is separate from the stored object. / Map storing the cache. They key is a look up key for the object, the value is an instance of the Entry class, which wraps the object with a reference count. {@type <object, Entry>}

### clear()

Clear the cache, without destroying the objects.

### get()

Get the object from the cache with the given key, while incrementing the reference count. If the object is not in the cache, returns null.

#### 매개변수

- `key`: `object` - The key to look up the object.

#### 반환

`object`: The object, or null if not found.

### set()

Put the object in the cache with the given key. The object cannot be in the cache already. This sets its reference count to 1.

#### 매개변수

- `key`: `object` - The key to store the object under.
- `object`: `object` - The object to store.

### release()

Remove the object reference from the cache with the given key. If the reference count reaches zero, the object is destroyed.

#### 매개변수

- `key`: `object` - The key to remove the object under.

