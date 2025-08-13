# AudioHandler

**카테고리:** Sound

## 메서드

### 생성자

#### 매개변수

- `app`: `AppBase` - The running {@link AppBase}.

### _createSound()

Loads an audio asset using an AudioContext by URL and calls success or error with the created resource or error respectively.

#### 매개변수

- `url`: `string` - The url of the audio asset.
- `success`: `Function` - Function to be called if the audio asset was loaded or if we
- `error`: `Function` - Function to be called if there was an error while loading the

