# 2026 运动专版

适用于年报设计样稿和匿名演示。只用虚构或已脱敏的个人记录。日历、节日与叙述固定为 2026，电影版统计到 12 月 25 日。两款都有单独的档案结构，无法用通用模板的 pages 自动推导。不要用示例日期、称号、体测结论或陪练人数代替真实记录。

## 打开与改稿

解压后用浏览器打开 examples/index.html 或 examples/studio.html。选「3D 手办」或「年度电影」。选「换档案」后可改示例称呼、课次，下载单份 HTML。已下载的文件在地址末尾加 `?edit=1` 可继续编辑。更换档案时会重新载入该档案的原始值。编辑器保留原有日期和其他指标，修改课次不生成新日期。海报会显示部分统计，外发前核对图片。普通示例 HTML 包含所有演示档案，不作权限控制。

开发者从根目录运行以下命令。生成 HTML 只需要 Python 3.9+，无需 Node、模型服务或本地服务器。

```sh
python scripts/sports.py --theme crystal --member man -o out/figure.html
python scripts/sports.py --theme film --member full -o out/movie.html
python scripts/sports.py --theme film --data assets/sports/film.json --member short -o out/short.html
```

## 3D 手办 crystal

复制 [crystal.json](../assets/sports/crystal.json) 到工作目录，保留一个档案。键须和 id 一致。内置 man、yu、ning、qi、zhou、mu、an、chen 八份示例。点分身或上滑开启，右上菜单连播。支持回看、收集杠铃片、点按击掌、月份探索和五类分享图，具体入口随分支变化。渲染依赖 WebGL 2，不可用时显示年度摘要。

- name 为称呼，hair 选 bun、crop、pony。lessons 为课次，days 为训练天数，span 为区间天数。dates 是去重的训练日期偏移，1 月 1 日为 0，12 月 25 日为 358。天数应与明细一致。
- age 为展示年龄，gain 为肌肉增长量，waist、fat、weight 为减少量，分别按厘米、百分点、千克显示。没有体测时按短档案设空。只适合该变化方向，反向变化需改叙事。
- coaches 为 1–3 位示例教练的陪练次数，人物样式在 [members.js](../assets/sports/crystal/members.js)。races、clock、station 是挑战次数、成绩和站点。locations 为 1–2 组城市和场馆数。groups 为团课次数，first 为首次参加的月、日。
- 修改模型、灯光或场景后，在 assets/sports/crystal 下执行 `npm install --no-save --package-lock=false three@0.180.0 esbuild@0.25.11` 和 `node bundle.cjs`，再重建 HTML。模板自带编译好的 scene.bundle.js。Three.js 和字体声明随包内嵌。

## 逐镜电影 film

左上角「章节」按当前档案列出时间点。打开目录暂停，关闭目录恢复原进度，选中章节切到手动播放。全量示例的场馆胶片从 00:40 开始。

复制 [film.json](../assets/sports/film.json)。键可选 full、short、home、minimal、returning、new。name 为称呼，online 为天数，known 为相识天数，lessons 为课次，dates 同上。tests 按时间排列，每次依次填骨骼肌、体脂率、体重和腰围。age 与 band 为示例展示字段。race 为赛事记录，conditioning 为体能课次数，coaches 是姓名、陪练次数与示例头像键。home 为主城市，venues 每组为城市、场馆、插画编号（6、18 或 19）。first 为首次体验的显示日期，group 为团课次数。无课程时看 returning、new 的结构。

点右上角播放或按空格连播。手动模式上下切章，左右换明细，点月份和分享按钮查看详情。默认 full 依次呈现封面、账单、体测、年龄、体能挑战、教练、城市、场馆胶片、四季和年历。完整时间线 68 秒，省略章节会缩短时间。图集按脚底锚点绘制，四季为无声循环背景，场馆、器械与头像由 illustrations.js 绘制。两种 H5 都只有动作音效。

### 导出无声 MP4

另需 FFmpeg 在 PATH 中，并安装 Python Playwright 和 Chromium。使用系统 Chrome 时可将 CHROMIUM 环境变量指向其可执行文件。

```sh
python -m pip install playwright
python -m playwright install chromium
python scripts/export_movie.py out/movie.html -o out/movie.mp4
```

默认按 780 × 1688，30 fps 逐帧导出，约 2,040 帧。已存在的输出不会被覆盖。只对本工具生成的可信电影 HTML 执行导出。支持 `--scale 1` 和 `--fps 24` 生成较小预览。导出后对照章节时间、训练日总数、课次、示例标记和片尾。
