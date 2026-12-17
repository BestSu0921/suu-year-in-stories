[简体中文](README.md) | **English** | [日本語](README.ja.md) | [한국어](README.ko.md)

# Year in Stories (`suu-year-in-stories`) · v2.4.0

Turn a few lines of notes, a memory, or an annual recap into an interactive, offline-ready mobile web story. Ships with **10 general-purpose templates**, **2 bespoke fitness editions** (a 68-second interactive film and a rotatable 3D figurine), and **3 double-sided 3D keepsake demos**—zero accounts, zero backend APIs, zero external runtime scripts.

**Live Demo** — Try all 12 templates and 3D keepsakes right in your browser: **[Open Interactive Gallery](https://bestsu0921.github.io/suu-year-in-stories/)** (or download the repo and open [examples/index.html](examples/index.html) offline).

<p align="center">
  <img src="examples/preview-posters.jpg" alt="10 general templates and shareable posters" width="100%" />
</p>
<p align="center">
  <img src="examples/preview-styles.jpg" alt="Three distinct covers from the same 3 lines of reading notes" width="49%" />
  <img src="examples/preview-crystal.jpg" alt="Rotatable 3D figurine, display dome, and partner snapshot" width="49%" />
</p>
<p align="center">
  <a href="https://bestsu0921.github.io/suu-year-in-stories/examples/film.html">
    <img src="examples/preview-film.gif" alt="68-second interactive film transition preview — click to open live demo" width="320" />
  </a>
  <br />
  <sub><em>68s Interactive Film highlight (tap the preview above to launch the live interactive edition)</em></sub>
</p>

### Featured Live Demos

- **[Crystal Keepsake (3D Figurine)](https://bestsu0921.github.io/suu-year-in-stories/examples/crystal.html)** ([local](examples/crystal.html)) — Spin the 3D figurine, high-five your workout partner, stack weight plates, and export snapshots. 8 fictional profiles, up to 8 scenes.
- **[Forge Persistence Into Light (68s Film)](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html)** ([local](examples/film.html)) — Tap play in the top-right corner for the full 10-chapter, 68-second interactive movie (auto-adapts to 40s / 12s for sparse profiles). Exportable to silent MP4.
- **[Template Studio & Editor](https://bestsu0921.github.io/suu-year-in-stories/examples/studio.html)** ([local](examples/studio.html)) — Compare 3 styles side by side from the same input, edit live, and export a standalone offline H5 + share posters.
- **[Reading](https://bestsu0921.github.io/suu-year-in-stories/examples/reading.html) · [Travel](https://bestsu0921.github.io/suu-year-in-stories/examples/travel.html) · [Listening](https://bestsu0921.github.io/suu-year-in-stories/examples/listening.html)** ([local](examples/reading.html)) — Draggable double-sided 3D WebGL keepsakes with monthly exploration and automatic static fallback.
- **[Night Express](https://bestsu0921.github.io/suu-year-in-stories/examples/cinema.html) · [Company Recap (3 Audiences)](https://bestsu0921.github.io/suu-year-in-stories/examples/company.html)** ([local](examples/cinema.html)) — 7-second rain-night train opening and multi-audience storytelling from one shared dataset.

## Quick Start

### 1. Install as an AI Agent Skill (Recommended)

Works with Claude Code, Codex, Cursor, Antigravity, and other Agent Skills-compatible assistants:

```sh
npx skills add BestSu0921/suu-year-in-stories
```

Or clone/download the repository into your assistant's skills directory (keeping [SKILL.md](SKILL.md) at the root), then prompt your assistant:

> Use `$suu-year-in-stories` to build a mobile year-in-review for my book club. I finished 12 books, re-read 2, and missed my subway stop in April because I was absorbed in a chapter. Show me 3 clickable style directions first and tell me which one fits best. Don't invent missing numbers.

### 2. Local CLI (Python 3.9+ stdlib only)

```sh
python scripts/keepsake.py assets/records/reading.json -o out/book.html
python scripts/keepsake.py assets/records/reading.json --public --max-kib 96 -o out/public.html
python scripts/build.py assets/samples/travel.json --theme breeze -o out/trip.html
python scripts/build.py assets/samples/company.json --guide --picks form,trail,cinema -o out/choose.html
python scripts/sports.py --theme crystal --member man -o out/figure.html
python scripts/sports.py --theme film --member full -o out/movie.html
```

## Choose Your Track

| What you have | Entry & Docs | Output |
| --- | --- | --- |
| Summary metrics, moments, photos, or monthly counts | [Data spec](references/data.md) · [Samples](assets/samples) | 11 page layouts, 10 themes, 3-way comparison studio, PNG posters |
| 2026 training profile | [Training editions & MP4 export](references/training.md) | Three.js 3D figurine, 10-chapter interactive film, silent MP4 via Playwright + FFmpeg |
| Dated reading / travel / listening logs | [Keepsake spec](references/keepsake.md) · [Records](assets/records) | Double-sided WebGL keepsake with static fallback |
| Custom brand brief or reference film | [Art direction](references/art-direction.md) · [Production](references/production.md) | Bespoke storyboard & production guidelines |
| Custom renderer | [Extension guide](references/direction.md) | Bring your own Canvas/WebGL engine & shell |

## Privacy & Publishing

Standard exported HTML files embed their input data so they work offline; the studio file keeps full drafts. Before sharing externally, use `--public` with `build.py` or `keepsake.py` to strip unshared text and private fields, and verify the generated HTML and poster images. All bundled sample data is fictional.

## License

Code is licensed under [MIT](LICENSE). Bundled fonts and subsets retain their respective SIL OFL 1.1 licenses; see [NOTICE.md](NOTICE.md) and [CHANGELOG.md](CHANGELOG.md).
