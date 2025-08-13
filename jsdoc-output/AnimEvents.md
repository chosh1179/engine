# AnimEvents

**카테고리:** Animation

AnimEvents stores a sorted array of animation events which should fire sequentially during the playback of an {@link AnimTrack}.

## 메서드

### 생성자

AnimEvents stores a sorted array of animation events which should fire sequentially during the playback of an {@link AnimTrack}.

#### 매개변수

- `events`: `object[]` - An array of animation events.

#### 예제

```javascript
const events = new pc.AnimEvents([
{
name: 'my_event',
time: 1.3, // given in seconds
// any additional properties added are optional and will be available in the EventHandler callback's event object
myProperty: 'test',
myOtherProperty: true
}
]);
animTrack.events = events;
```

