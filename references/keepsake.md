# 一天与一条记录

在技能根目录执行。仅需要 Python 3.9+。生成页包含代码与数据，可断网使用。

```sh
python scripts/keepsake.py assets/records/reading.json -o book.html --max-kib 96
python scripts/keepsake.py assets/records/travel.json -o trip.html --public
python scripts/keepsake.py assets/records/listening.json -o radio.html
```

输入为一个人的一年。复制样例到自己的工作区，脚本不修改原文件。

```json
{"year":2026,"kind":"reading","example":true,"records":[
  {"date":"2026-04-07","label":"窗边翻过的一页","share":true},
  {"date":"2026-04-07","label":"没有发出的书评","share":false}
]}
```

- kind 选 reading、travel、listening。日期取已转换为本地自然日的 YYYY-MM-DD。label 最多 16 字。同日同名判为重复，同日不同条只算一天。无法证明读完、到访或播放次数时，不替换计量单位。
- 月份对应封面从左到右的十二格，背面列每月天数。月份内底边的亮点按 1–31 日定位。空月表示未收录，不能推断用户未活动。没有记录时保留空白封面，不生成分享图。
- 个人版 HTML 含全部传入记录。仅 share 为 true 的记录进入海报，按公开子集重新算天数。外发 HTML 加 --public，在渲染前过滤，并复核保留的标题文字。两种分享都没有内容时，个人版隐藏保存，公开构建报错。
- 在封面横拖或点按翻面。点月份跳读，同月多条可点读。按左右方向键、上下滑动或用按钮翻页。连播期间点暂停，切到后台自动冻结。最后一页可重看或保存 1080 × 1620 PNG。声音案例只呈现听歌记录，无音轨。

## 换一种藏品

[art.js](../assets/keepsake/art.js) 按公开范围绘制独立正反面，切勿复用私密画面截图。[mesh.js](../assets/keepsake/mesh.js) 给闭合六面体贴图，顶点单位以半高为 1，深度和封面宽高比独立控制。角度用弧度。无 WebGL 或丢失上下文时回退双面图。它适合书、票册、唱片套，无法直接模拟人物关节或任意模型。

[story.js](../assets/keepsake/story.js) 负责时钟、按月分支、操作和四季横移。入口分别为翻书 openBook、列车与胶片 crossing、无声唱片 recordPlayer。切换主题先改物件和可执行的动作，再换叙事。看一条、同日两条、跨季、无记录、全私密、丢失图形上下文六种情况。打开海报后对照原始记录复算。
