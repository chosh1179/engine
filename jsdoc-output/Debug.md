# Debug

Engine debug log system. Note that the logging only executes in the debug build of the engine, and is stripped out in other builds.

## 정적 속성

### _loggedMessages

**타입:** `Set<string>`

Engine debug log system. Note that the logging only executes in the debug build of the engine, and is stripped out in other builds. / Set storing already logged messages, to only print each unique message one time.

