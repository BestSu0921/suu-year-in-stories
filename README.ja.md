[简体中文](README.md) | [English](README.en.md) | **日本語** | [한국어](README.ko.md)

# 年迹 · Year in Stories (`suu-year-in-stories`) · v2.4.0

数行のメモ、思い出の一コマ、または年間データを、オフラインでも開けるスマホ向けインタラクティブ年次レポート H5 に仕上げる AI Agent Skill です。**汎用テンプレート 10 種**、**フィットネス特化版 2 種**（68 秒インタラクティブ映像・360° 回転できる 3D フィギュア）、**両面 3D コレクション 3 種**を収録。アカウント登録・バックエンド・外部スクリプトは一切不要です。

**オンライン体験** — ダウンロード不要でそのまま触れます：**[デモ一覧を開く](https://bestsu0921.github.io/suu-year-in-stories/)**（オフラインで試す場合は ZIP 展開後に [examples/index.html](examples/index.html) を開いてください）。

<p align="center">
  <img src="examples/preview-posters.jpg" alt="汎用テンプレート10種とシェア用ポスターのプレビュー" width="100%" />
</p>
<p align="center">
  <img src="examples/preview-styles.jpg" alt="同じ3行の読書メモから自動生成した3パターンの表紙" width="49%" />
  <img src="examples/preview-crystal.jpg" alt="回転できる3Dフィギュア・コレクションケース・ハイタッチ写真" width="49%" />
</p>
<p align="center">
  <a href="https://bestsu0921.github.io/suu-year-in-stories/examples/film.html">
    <img src="examples/preview-film.gif" alt="68秒インタラクティブ映画のハイライト（クリックで体験版を開く）" width="320" />
  </a>
  <br />
  <sub><em>68秒インタラクティブ映画のハイライト（画像クリックでそのまま操作できる体験版が開きます）</em></sub>
</p>

### 主なライブデモ

- **[紫晶コレクション（3D フィギュア）](https://bestsu0921.github.io/suu-year-in-stories/examples/crystal.html)**（[ローカル](examples/crystal.html)） — 指で回せる 3D フィギュア、パートナーとのハイタッチ、プレート収集と記念ポスター書き出し。
- **[68 秒インタラクティブ映画](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html)**（[ローカル](examples/film.html)） — 右上の再生ボタンで全 10 章・68 秒を連続再生。記録が少ない人向けには 40 秒 / 12 秒へ自動短縮。無音 MP4 書き出し対応。
- **[テンプレート選様・エディタ](https://bestsu0921.github.io/suu-year-in-stories/examples/studio.html)**（[ローカル](examples/studio.html)） — 同じデータで 3 案を比較し、その場で編集して単一オフライン HTML とシェア用ポスターを出力。
- **[読書誌](https://bestsu0921.github.io/suu-year-in-stories/examples/reading.html) · [旅行誌](https://bestsu0921.github.io/suu-year-in-stories/examples/travel.html) · [音楽誌](https://bestsu0921.github.io/suu-year-in-stories/examples/listening.html)**（[ローカル](examples/reading.html)） — ドラッグで裏返せる WebGL 両面コレクション（非対応環境向け静的フォールバック付き）。
- **[夜行列車](https://bestsu0921.github.io/suu-year-in-stories/examples/cinema.html) · [企業年報（3つの視点）](https://bestsu0921.github.io/suu-year-in-stories/examples/company.html)**（[ローカル](examples/cinema.html)） — 7 秒シネマティック導入と、顧客・社員・経営層向けのストーリー切り替え。

## クイックスタート

### 1. AI アシスタントに Skill として追加（おすすめ）

Claude Code / Codex / Cursor / Antigravity など Agent Skills 対応ツールで 1 行インストールできます：

```sh
npx skills add BestSu0921/suu-year-in-stories
```

またはリポジトリをダウンロードし、`SKILL.md` をルートに残したままスキルディレクトリへ配置して、以下のように話しかけてください：

> `$suu-year-in-stories` を使ってスマホ向け年間読書振り返りを作って。今年読了は 12 冊、再読は 2 冊、4 月に電車で読みふけって一駅乗り過ごした。まずはクリックできる 3 案と一番おすすめの理由を見せて。ない数字は作らないで。

### 2. CLI で直接ビルド（Python 3.9+ 標準ライブラリのみ）

```sh
python scripts/keepsake.py assets/records/reading.json -o out/book.html
python scripts/keepsake.py assets/records/reading.json --public --max-kib 96 -o out/public.html
python scripts/build.py assets/samples/travel.json --theme breeze -o out/trip.html
python scripts/build.py assets/samples/company.json --guide --picks form,trail,cinema -o out/choose.html
python scripts/sports.py --theme crystal --member man -o out/figure.html
python scripts/sports.py --theme film --member full -o out/movie.html
```

## プライバシーとライセンス

通常の書き出し HTML には入力データがそのまま含まれます。外部公開用には `build.py` / `keepsake.py` の `--public` オプションで非公開メモや項目を除外してください。同梱サンプルはすべて架空データです。

コードは [MIT](LICENSE) ライセンス、同梱フォントは各 SIL OFL 1.1 に従います。詳細は [NOTICE.md](NOTICE.md) および [CHANGELOG.md](CHANGELOG.md) を参照してください。
