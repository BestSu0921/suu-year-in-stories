# suu-year-in-stories · 年度报告设计师

一张车票、一段留言，或者一整年的数据，都可以做成一份能翻阅、能互动的年报。

**[下载完整技能和离线选样页](https://github.com/BestSu0921/suu-year-in-stories/archive/refs/heads/main.zip)** · [输入格式](references/data.md) · [设计方法](references/art-direction.md)

保存 [examples/studio.html](examples/studio.html) 后用浏览器打开。选「放映室」体验一份虚构的社区影展年报，或者点「填我的数据」，把下面两行粘进去试试。

```text
四月 | 风先来了 | 银幕鼓成了帆，前排两位观众一人拉住一个角。
露天放映 27 场 | 有一场在雨中搬进了长廊。
```

选样页会推荐三款不同的呈现方式。可以换一组、改标题、加照片、重播片头，再导出一个独立 HTML。刷新前记得导出。

<p>
  <img src="examples/calendar.png" alt="月历，点八月查看当月场次" width="245">
  <img src="examples/print.png" alt="河岸放映室的年度纪念海报" width="315">
</p>

## 和 AI 一起做

将仓库解压后的目录命名为 `suu-year-in-stories`，放到你的 AI 工具支持的技能目录里，确保目录下能直接看到 [SKILL.md](SKILL.md)。也可以让能读文件的助手直接阅读它。没有额外的技能依赖。

> 用 $suu-year-in-stories 帮我做一份阅读年报。最想留住的是四月那晚，书店停电了，我们点着蜡烛读完最后一页。画面轻盈些，直接做一版，读完就停。

> 用 $suu-year-in-stories 看看我提供的表格，给同一份内容做三种不同的交互方向。告诉我最推荐哪种，理由要和材料有关。

内置 25 款模板，覆盖 20 个主要方向和 5 个变体。想跳出模板时，可让助手根据材料从零设计画面、镜头和交互。默认交付独立网页，放进哪个项目由你决定。

## 从 JSON 生成

在仓库根目录用 Python 3.9+ 运行即可，只用标准库。Windows 可把 `python` 换成 `py -3`。

```sh
python scripts/build.py assets/samples/cinema-club.json --guide --picks bloom,letter,museum -o output/choose.html
python scripts/build.py assets/samples/cinema-club.json --theme bloom -o output/story.html
```

复制 [虚构样例](assets/samples) 到工作目录，按[输入格式](references/data.md)改写。`moment` 只需文字，可加照片。`months` 让十二个月的记录可以点读，零和没有数据分开画。设置 `poster: false`，读者就能停在最后一页正文。

## 分享前

所有样例均为虚构。生成和预览可离线进行。选样页包含全部草稿，导出的 HTML 仍包含当前报告的完整内容。关闭某项分享仅从海报中隐藏它。对外发送前，请先移除不宜公开的内容，检查图片和统计范围，再生成公开版。

代码采用 [MIT 许可](LICENSE)。自行添加的照片、标志和数据需有相应使用权限。
