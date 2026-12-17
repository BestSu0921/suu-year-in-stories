# 复验与贡献

在根目录执行。生成器使用 Python 标准库，浏览器测试另需 Playwright。CHROMIUM 可指向本机 Chrome 可执行文件。

```sh
python -B tests/build.py
python -B tests/privacy.py
node tests/rank.cjs
python -m pip install playwright
python -m playwright install chromium
python -B tests/browser.py
python -B tests/keepsake.py
python -B tests/examples.py
python -B tests/training.py
npm install --no-save --package-lock=false playwright @napi-rs/canvas
npx playwright install chromium
node tests/motion.cjs
node tests/render.cjs
```

提交前注明改动影响、复现步骤和验证环境。新增主题同时提供独立样例、推荐信号、数据边界和减少动效测试。不要提交真实用户数据、私有品牌素材或不明来源的媒体。报告隐私问题时提供虚构最小复现，避免在公开问题中粘贴敏感内容。
