# ScrollViewComponent

**카테고리:** User

## 메서드

### 생성자

#### 매개변수

- `system`: `ScrollViewComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

#### 예제

```javascript
entity.scrollview.on('set:scroll', (scroll) => {
console.log(`Horizontal scroll position: ${scroll.x}`);
console.log(`Vertical scroll position: ${scroll.y}`);
});
```

### _setValue()

### _toggleLifecycleListeners()

#### 매개변수

- `onOrOff`: `string` - 'on' or 'off'.

### _toggleElementListeners()

#### 매개변수

- `onOrOff`: `string` - 'on' or 'off'.

## 정적 속성

### EVENT_SETSCROLL

