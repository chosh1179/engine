# IndexedList

A ordered list-type data structure that can provide item look up by key and can also return a list.

## 메서드

### push()

A ordered list-type data structure that can provide item look up by key and can also return a list.

#### 매개변수

- `key`: `string` - Key used to look up item in index.
- `item`: `object` - Item to be stored.

### has()

Test whether a key has been added to the index.

#### 매개변수

- `key`: `string` - The key to test.

#### 반환

`boolean`: Returns true if key is in the index, false if not.

### get()

Return the item indexed by a key.

#### 매개변수

- `key`: `string` - The key of the item to retrieve.

#### 반환

`object|null`: The item stored at key. Returns null if key is not in the index.

### remove()

Remove the item indexed by key from the list.

#### 매개변수

- `key`: `string` - The key at which to remove the item.

#### 반환

`boolean`: Returns true if the key exists and an item was removed, returns false if

### list()

Returns the list of items.

#### 반환

`object[]`: The list of items.

### clear()

Remove all items from the list.

