# PC 宽屏年终总结专版

面向大屏汇报、公司/团队年度总结与 3–24 章完整内容展示。全部脚本仅依赖 Python 3 标准库，输出 100% 离线单文件 HTML，同时兼容 16:9 标准屏与 21:9 / 32:9 超宽屏。

## 内置四款 PC 宽屏模板

| 模板代码 | 视觉风格与节奏 | 适用场景 |
| --- | --- | --- |
| `cinema` | 一镜到底电影版：双画布超宽羽化 + 连续镜头转场 + 柔和和弦音效 + 默认 `1.6x` 连播 | 全员大会、沉浸播放与多章连续叙事 |
| `luminous` | 浮光记忆版：等比 `cover` 星空流场 + 琉璃年章片头 + 分章情绪光色 | 指标密集、年度里程碑、稳重高质感汇报 |
| `kinetic` | 破风动感版：能量线圈与宽幅速度线 + 斜切大字 + 多段计时进度条 + 柔光斜带切幕 | 强调增速、冲刺节奏与高燃年会开场 |
| `editorial` | 官网长卷版：暗黑与暖纸交替章节 + 左侧悬浮进度轨 + 鼠标微光边框 | 管理层与全员深度细读、自由滚屏浏览 |

> 若需要实时三维舞台拆解或手工折纸立体书，可沿路线二结合 Three.js 空间舞台或纸艺场景实现，并同样遵守下方五条 PC 宽屏工程规范。

## 快速构建命令

在技能根目录运行，输出目录务必指向独立交付路径，切勿将真实材料写入技能目录：

```bash
python3 scripts/widescreen.py assets/widescreen/company-pc.json --theme all -o /absolute/output/gallery.html
python3 scripts/widescreen.py /absolute/work/report.json --theme cinema -o /absolute/output/cinema.html
python3 scripts/widescreen.py /absolute/work/report.json --theme all --public -o /absolute/output/public-gallery.html
```

- `--theme all`：一次产出 4 套单文件（`<名称>-cinema.html`、`<名称>-luminous.html`、`<名称>-kinetic.html`、`<名称>-editorial.html`）以及可离线互跳的总览展厅页。
- `--public`：仅保留 `share: true` 的章节，自动剔除内部复盘等私有章。
- `--max-kib N`：限制单个生成 HTML 的体积上限。
- `--allow-draft`：临时放行草稿里的内部校对词；正式交付默认开启纯陈述门禁。

## 数据协议与六种章节版式

样例见 [company-pc.json](../assets/widescreen/company-pc.json)（虚构公司数据）。每章通过 `kind` 声明版式，所有四套模板共享同一份 JSON，支持 3–24 章：

- `cover`：开篇主标题、导语与 3–4 枚年度锚点卡。
- `hero-metric`：超大核心指标（`hero: {value, unit, delta, label}`）配右侧 2–3 张明细卡。
- `comparison`：多组横向/柱状对比（`items: [{label, value, display, note, highlight}]`）。
- `timeline`：横向节点里程碑轨（`items: [{date, title, value, note}]`）。
- `matrix`：多维卡片矩阵（`items: [{tag, title, value, desc}]`）。
- `closing`：来年主线规划、结语与 `1920×1080` PNG 纪念海报一键导出。

## 五条 PC 宽屏交付规范

1. **超宽屏铺满与 HUD 锚定**：背景、3D 画布或氛围层必须 `100vw × 100vh` 等比铺满（`cover` / `Hor+` / 羽化 `#bleed`），不留生硬黑边、不横向拉伸星点；顶栏、底栏和侧边导航锚定在居中安全内容宽内，顶底渐变遮罩贯通 `100vw`。
2. **连播节奏与倍速切换**：带自动连播的页面标配倍速按钮（`1.0x / 1.5x / 2.0x` 或电影版 `1.6x / 2.2x / 1.0x`），切后台自动暂停计时，尊重 `prefers-reduced-motion`。
3. **防闪眼转场**：禁止高饱和或纯白不透明整屏色块快闪切幕；撞色切换采用低透明度柔光斜带和平滑背景色过渡。
4. **面向无上下文读者的纯陈述门禁**：主屏与详读弹窗只写自然事实陈述；统计截止日与归属范围用自然语言放进 `footnote`。默认拦截「口径」「防重复汇总」「分母说明」「示意动画」「底座示意」「按原稿」「TODO」「TBD」等内部制作词。
5. **多稿同题单一事实源**：同题制作多个 PC 版本时，先维护一份唯一事实源文件再同步生成，确保日期、数字与称呼跨稿一致。验收必须覆盖 `1920×1080` 与 `2560×1080`（21:9 超宽）视口。
