# ObjectPool

A pool of reusable objects of the same type. Designed to promote reuse of objects to reduce garbage collection.

## 속성

### _constructor

**타입:** `new (...args: any[]) => any`

A pool of reusable objects of the same type. Designed to promote reuse of objects to reduce garbage collection.

## 메서드

### 생성자

A pool of reusable objects of the same type. Designed to promote reuse of objects to reduce garbage collection.

#### 매개변수

- `constructorFunc`: `T` - The constructor function for the
- `size`: `number` - The initial number of object instances to allocate.

### _resize()

#### 매개변수

- `size`: `number` - The number of object instances to allocate.

### allocate()

Returns an object instance from the pool. If no instances are available, the pool will be doubled in size and a new instance will be returned.

#### 반환

`InstanceType<T>`: An object instance from the pool.

### freeAll()

All object instances in the pool will be available again. The pool itself will not be resized.

