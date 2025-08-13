# ModelHandler

**카테고리:** Graphics

## 메서드

### 생성자

#### 매개변수

- `url`: `string` - The resource url.
- `data`: `object` - The raw model data.
- `app`: `AppBase` - The running {@link AppBase}.

#### 반환

`boolean`: Return true if this parser should be used to parse the data into a

### addParser()

Add a parser that converts raw data into a {@link Model}. Default parser is for JSON models.

#### 매개변수

- `parser`: `object` - See JsonModelParser for example.
- `decider`: `AddParserCallback` - Function that decides on which parser to use. Function

