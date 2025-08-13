# SortedLoopArray

Helper class used to hold an array of items in a specific order. This array is safe to modify while we loop through it. The class assumes that it holds objects that need to be sorted based on one of their fields.

## 속성

### _sortBy

**타입:** `object[]`

Helper class used to hold an array of items in a specific order. This array is safe to modify while we loop through it. The class assumes that it holds objects that need to be sorted based on one of their fields.

## 메서드

### 생성자

Helper class used to hold an array of items in a specific order. This array is safe to modify while we loop through it. The class assumes that it holds objects that need to be sorted based on one of their fields.

#### 매개변수

- `args`: `object` - Arguments.
- `args.sortBy`: `string` - The name of the field that each element in the array is going

#### 예제

```javascript
const array = new pc.SortedLoopArray({ sortBy: 'priority' });
array.insert(item); // adds item to the right slot based on item.priority
array.append(item); // adds item to the end of the array
array.remove(item); // removes item from array
for (array.loopIndex = 0; array.loopIndex < array.length; array.loopIndex++) {
// do things with array elements
// safe to remove and add elements into the array while looping
}
```

### _binarySearch()

Searches for the right spot to insert the specified item.

#### 매개변수

- `item`: `object` - The item.

#### 반환

`number`: The index where to insert the item.

### insert()

Inserts the specified item into the array at the right index based on the 'sortBy' field passed into the constructor. This also adjusts the loopIndex accordingly.

#### 매개변수

- `item`: `object` - The item to insert.

### append()

Appends the specified item to the end of the array. Faster than insert() as it does not binary search for the right index. This also adjusts the loopIndex accordingly.

#### 매개변수

- `item`: `object` - The item to append.

### remove()

Removes the specified item from the array.

#### 매개변수

- `item`: `object` - The item to remove.

### sort()

Sorts elements in the array based on the 'sortBy' field passed into the constructor. This also updates the loopIndex if we are currently looping. WARNING: Be careful if you are sorting while iterating because if after sorting the array element that you are currently processing is moved behind other elements then you might end up iterating over elements more than once!

