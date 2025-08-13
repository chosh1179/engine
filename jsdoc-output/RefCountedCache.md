# RefCountedCache

Class implementing reference counting cache for objects. The objects itself is used as the key. If you need a reference counted cache for objects accessed by a key, use {@link RefCountedKeyCache}.

## 메서드

### destroy()

Class implementing reference counting cache for objects. The objects itself is used as the key. If you need a reference counted cache for objects accessed by a key, use {@link RefCountedKeyCache}. / The cache. The key is the object being stored in the cache. The value is ref count of the object. When that reaches zero, destroy function on the object gets called and object is removed from the cache.

### incRef()

Add object reference to the cache.

#### 매개변수

- `object`: `object` - The object to add.

### decRef()

Remove object reference from the cache.

#### 매개변수

- `object`: `object` - The object to remove.

