# KeyboardEvent

**카테고리:** Input

## 메서드

### 생성자

#### 매개변수

- `keyboard`: `Keyboard` - The keyboard object which is firing the event.
- `event`: `globalThis.KeyboardEvent` - The original browser event that was fired.

#### 예제

```javascript
const onKeyDown = function (e) {
if (e.key === pc.KEY_SPACE) {
// space key pressed
}
e.event.preventDefault(); // Use original browser event to prevent browser action.
};
app.keyboard.on("keydown", onKeyDown, this);
```

