# Render

## 메서드

### decRefMeshes()

#### 예제

```javascript
render.on('set:meshes', (meshes) => {
console.log(`Render has ${meshes.length} meshes`);
});
```

### incRefMeshes()

Increments ref count on all meshes.

## 정적 속성

### EVENT_SETMESHES

