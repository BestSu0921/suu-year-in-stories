[简体中文](README.md) | [English](README.en.md) | **日本語** | [한국어](README.ko.md)

# 年迹 · Year in Stories (`suu-year-in-stories`) · v2.5.0

数行のメモ、思い出の一コマ、または年間データを、オフラインでも開けるスマホ向けインタラクティブ年次レポート H5 に仕上げる AI Agent Skill です。**汎用テンプレート 10 種**、**フィットネス特化版 2 種**（68 秒インタラクティブ映像・360° 回転できる 3D フィギュア）、**両面 3D コレクション 3 種**を収録。アカウント登録・バックエンド・外部スクリプトは一切不要です。

> **オンライン体験：** **[デモ一覧を開く →](https://bestsu0921.github.io/suu-year-in-stories/)**　｜　ZIP 展開後は [examples/index.html](examples/index.html) をオフラインで開けます。

## プレビュー

### 1. 汎用テンプレート 10 種 & 3D フィギュア

<p align="center">
  <img src="examples/preview-posters.jpg" alt="汎用テンプレート10種とシェア用ポスターのプレビュー" width="100%" />
</p>
<p align="center">
  <img src="examples/preview-styles.jpg" alt="同じ3行の読書メモから自動生成した3パターンの表紙" width="49%" />
  <img src="examples/preview-crystal.jpg" alt="回転できる3Dフィギュア・コレクションケース・ハイタッチ写真" width="49%" />
</p>

### 2. 68 秒インタラクティブ映画（無音デモ）

https://github.com/user-attachments/assets/0dbe9fe2-9c9f-466a-a84d-d0b587b28cb7

*全 10 章の連続再生デモです。**[オンライン体験版](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html)** ではチャプター移動、季節切替、記録量に応じた分岐（68秒 / 40秒 / 12秒）を直接操作できます。*

### 3. ライブデモ一覧

| デモ | 見どころ | リンク |
| --- | --- | --- |
| **PC ワイドスクリーン 4 種** | Cinema / Luminous / Kinetic / Editorial（16:9 & 21:9 ウルトラワイド対応・倍速再生） | [体験](https://bestsu0921.github.io/suu-year-in-stories/examples/widescreen.html) · [ローカル](examples/widescreen.html) |
| **紫晶コレクション** | 360° 回転できる 3D フィギュア、ハイタッチ演出、プレート収集（全 8 幕） | [体験](https://bestsu0921.github.io/suu-year-in-stories/examples/crystal.html) · [ローカル](examples/crystal.html) |
| **68 秒インタラクティブ映画** | 記録に応じて自動分岐（68秒 / 40秒 / 12秒）、無音 MP4 書き出し対応 | [体験](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html) · [ローカル](examples/film.html) |
| **選様・エディタ** | 同じ入力で 3 案を比較・編集し、単一オフライン H5 とポスターを出力 | [体験](https://bestsu0921.github.io/suu-year-in-stories/examples/studio.html) · [ローカル](examples/studio.html) |
| **両面 3D コレクション** | ドラッグで裏返せる WebGL 記念誌（静的フォールバック付き） | [読書](https://bestsu0921.github.io/suu-year-in-stories/examples/reading.html) · [旅行](https://bestsu0921.github.io/suu-year-in-stories/examples/travel.html) · [音楽](https://bestsu0921.github.io/suu-year-in-stories/examples/listening.html) |
| **夜行列車 · 企業年報** | 7 秒シネマティック導入／顧客・社員・経営層向けの 3 視点切替 | [夜行](https://bestsu0921.github.io/suu-year-in-stories/examples/cinema.html) · [企業](https://bestsu0921.github.io/suu-year-in-stories/examples/company.html) |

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
