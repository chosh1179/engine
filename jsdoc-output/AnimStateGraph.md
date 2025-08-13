# AnimStateGraph

**카테고리:** Animation

An asset resource which represents an anim state graph. It can be loaded into an anim component using the {@link AnimComponent#loadStateGraph} method. ## Usage Scripts can retrieve an AnimStateGraph instance from assets of type 'animstategraph'. An AnimStateGraph can then be loaded into an anim component as follows: ```javascript const animStateGraph = app.assets.get(ASSET_ID).resource; const entity = new pc.Entity(); entity.addComponent('anim'); entity.anim.loadStateGraph(animStateGraph); ```

## 메서드

### 생성자

An asset resource which represents an anim state graph. It can be loaded into an anim component using the {@link AnimComponent#loadStateGraph} method. ## Usage Scripts can retrieve an AnimStateGraph instance from assets of type 'animstategraph'. An AnimStateGraph can then be loaded into an anim component as follows: ```javascript const animStateGraph = app.assets.get(ASSET_ID).resource; const entity = new pc.Entity(); entity.addComponent('anim'); entity.anim.loadStateGraph(animStateGraph); ```

#### 매개변수

- `data`: `object` - The JSON data to create the AnimStateGraph from.

