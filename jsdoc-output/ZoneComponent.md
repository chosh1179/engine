# ZoneComponent

## 메서드

### 생성자

#### 매개변수

- `system`: `ZoneComponentSystem` - The ComponentSystem that created this Component.
- `entity`: `Entity` - The Entity that this Component is attached to.

#### 예제

```javascript
entity.zone.on('enable', () => {
console.log(`Zone component of entity '${entity.name}' has been enabled`);
});
```

```javascript
entity.zone.on('disable', () => {
console.log(`Zone component of entity '${entity.name}' has been disabled`);
});
```

```javascript
entity.zone.on('state', (enabled) => {
console.log(`Zone component of entity '${entity.name}' has been ${enabled ? 'enabled' : 'disabled'}`);
});
```

```javascript
entity.zone.on('remove', () => {
console.log(`Zone component removed from entity '${entity.name}'`);
});
```

## 정적 속성

### EVENT_ENABLE

### EVENT_DISABLE

Fired when the zone component is disabled. This event does not take into account the enabled state of the entity or any of its ancestors.

### EVENT_STATE

Fired when the enabled state of the zone component changes. This event does not take into account the enabled state of the entity or any of its ancestors.

### EVENT_REMOVE

Fired when a zone component is removed from an entity.

