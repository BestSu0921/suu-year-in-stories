**简体中文** | [English](README.en.md) | [日本語](README.ja.md) | [한국어](README.ko.md)

# 年迹 · Year in Stories 2.4.0

把几条记录、一段回忆或一份年度账单，做成能离线打开的手机竖屏网页。十款通用模板、两款运动专版和三份双面藏品示例，无需账号、接口或外部运行时脚本。

**在线体验**　无需下载，直接打开 **[在线示例入口](https://bestsu0921.github.io/suu-year-in-stories/)** 体验全部 12 套模板与双面藏品；也可下载完整项目并解压，本地离线打开 [examples/index.html](examples/index.html)。


https://github.com/user-attachments/assets/0dbe9fe2-9c9f-466a-a84d-d0b587b28cb7


<p align="center">
  <img src="examples/preview-posters.jpg" alt="十款通用模板单页与分享海报预览" width="100%" />
</p>
<p align="center">
  <img src="examples/preview-styles.jpg" alt="同一份三行读书记录自动排出的三版封面" width="49%" />
  <img src="examples/preview-crystal.jpg" alt="紫晶收藏 3D 可旋转手办与合影" width="49%" />
</p>
<p align="center">
  <a href="https://bestsu0921.github.io/suu-year-in-stories/examples/film.html">
    <img src="examples/preview-film.gif" alt="68 秒互动年度电影高光片段，点击进入在线互动版" width="320" />
  </a>
  <br />
  <sub><em>68 秒互动年度电影高光转场（点击上方动图直接打开在线互动版）</em></sub>
</p>

- [紫晶收藏](https://bestsu0921.github.io/suu-year-in-stories/examples/crystal.html)（[本地文件](examples/crystal.html)）　转动 3D 手办、击掌、收集杠铃片。8 组虚构档案，完整路线 8 幕。
- [把坚持铸成光](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html)（[本地文件](examples/film.html)）　点右上角连播，完整路线 10 章、68 秒。6 组虚构档案，可另行导出无声 MP4。
- [选样与编辑器](https://bestsu0921.github.io/suu-year-in-stories/examples/studio.html)（[本地文件](examples/studio.html)）　十款通用模板支持同一材料比稿与导出，两款运动专版可在「换档案」中编辑和下载。
- [阅读志](https://bestsu0921.github.io/suu-year-in-stories/examples/reading.html) · [旅行志](https://bestsu0921.github.io/suu-year-in-stories/examples/travel.html) · [听歌志](https://bestsu0921.github.io/suu-year-in-stories/examples/listening.html)（[本地文件](examples/reading.html)）　可拖动双面 3D 藏品，按日期点读记录。示例无音轨。
- [夜车](https://bestsu0921.github.io/suu-year-in-stories/examples/cinema.html) · [公司三种读法](https://bestsu0921.github.io/suu-year-in-stories/examples/company.html)（[本地文件](examples/cinema.html)）　电影运镜 7 秒片头与多受众版本切换。示例全部虚构。

## 一句话安装与使用

### 1. 给 AI 助手安装 Skill（推荐）

支持 Claude Code、Codex、Cursor、Antigravity 等兼容 Agent Skills 的助手：

```sh
npx skills add BestSu0921/suu-year-in-stories
```

也可以直接下载解压，将整个 `suu-year-in-stories` 目录放入助手的技能目录（保留根部的 [SKILL.md](SKILL.md)），或直接让助手读取该文件。示例指令：

> 用 $suu-year-in-stories 做一份手机年度回顾。只有两条读书记录，没有照片。先给我看能操作的小样，同一天只算一天。别公开文字。

### 2. 纯命令行生成

Python 3.9+，构建只用标准库。在解压后的目录中运行。

```sh
python scripts/keepsake.py assets/records/reading.json -o out/book.html
python scripts/keepsake.py assets/records/reading.json --public --max-kib 96 -o out/public.html
python scripts/build.py assets/samples/travel.json --theme breeze -o out/trip.html
python scripts/build.py assets/samples/company.json --guide --picks form,trail,cinema -o out/choose.html
python scripts/sports.py --theme crystal --member man -o out/figure.html
python scripts/sports.py --theme film --member full -o out/movie.html
```

复制一份 JSON 再修改。使用自己的材料时，填写真实统计期，核对数据后再将 example 改为 false。不要将输入文件或带个人信息的网页提交到公开仓库。

## 按材料选择

| 手上有什么 | 入口 | 能生成什么 |
| --- | --- | --- |
| 汇总数字、文字、照片或月历 | [输入说明](references/data.md) · [样例](assets/samples) | 11 种内容版式、10 款模板、三选一、海报 |
| 2026 训练档案 | [运动专版与视频导出](references/training.md) | Three.js 手办、十章电影 H5，另用 Playwright 和 FFmpeg 导出视频 |
| 带日期的阅读、旅行、听歌记录 | [藏品说明](references/keepsake.md) · [记录](assets/records) | 双面 WebGL 纪念册、月份、连播、静态双面回退 |
| 品牌需求或参考片 | [美术](references/art-direction.md) · [制作与审片](references/production.md) | 为助手或创作者提供原创分镜和制作方法，需按项目实现 |
| 自己的渲染器 | [扩展方式](references/direction.md) | 自定义引擎与页面外壳 |

## 外发前

普通 HTML 含当前输入，选样页含完整草稿。关闭海报分享不会清除源文件里的记录。build.py 和 keepsake.py 的 `--public` 只保留显式允许的内容。模板保留通用标题、正文和选中章节中的明细，记录版保留公开日期和标题。运动专版仅供脱敏演示，`--member` 只筛选档案，不移除档案内的字段。生成后检查网页源文件和图片。

公开版采用脚本绘制的 SVG 插图。手机性能、下载操作、应用内浏览器和字体因设备而异。若打开后不能拖转，可点按正反面或直接选月份。兼容性问题请附系统、浏览器、步骤和最小虚构输入。

## 开发与许可

- [测试与贡献](CONTRIBUTING.md) · [版本说明](CHANGELOG.md) · [许可与素材](NOTICE.md)
- [scripts](scripts) 包含生成器和矢量插图程序，[assets](assets) 包含模板、字体、示例与交互代码，[references](references) 包含创作约定，[agents](agents) 提供入口元数据，[tests](tests) 存放自动化测试。
- 代码采用 [MIT](LICENSE)。字体和字体子集使用各自随附的 SIL OFL 许可。
