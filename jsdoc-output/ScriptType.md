# ScriptType

**카테고리:** Script

## 속성

### __attributes

## 메서드

### 생성자

#### 매개변수

- `args`: `object` - The input arguments object.
- `args.app`: `AppBase` - The {@link AppBase} that is running the script.
- `args.entity`: `Entity` - The {@link Entity} that the script is attached to.

### initScript()

The interface to define attributes for Script Types. Refer to {@link ScriptAttributes}.

#### 매개변수

- `args`: `*` - initialization arguments

#### 예제

```javascript
var PlayerController = pc.createScript('playerController');

PlayerController.attributes.add('speed', {
type: 'number',
title: 'Speed',
placeholder: 'km/h',
default: 22.2
});
```

### initScriptType()

Expose initScript as initScriptType for backwards compatibility

#### 매개변수

- `args`: `*` - Initialization arguments

### __initializeAttributes()

#### 매개변수

- `force` (선택사항): `boolean` - Set to true to force initialization of the attributes.

