# ScrollbarComponent

**카테고리:** User

## 메서드

### 생성자

#### 매개변수

- `system`: `ScrollbarComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

#### 예제

```javascript
entity.scrollbar.on('set:value', (value) => {
console.log(`Scroll value is now ${value}`);
});
```

### _setValue()

### _toggleLifecycleListeners()

#### 매개변수

- `onOrOff`: `string` - 'on' or 'off'.

## 정적 속성

### EVENT_SETVALUE

