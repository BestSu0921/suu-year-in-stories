[简体中文](README.md) | **English** | [日本語](README.ja.md) | [한국어](README.ko.md)

# Year in Stories (`suu-year-in-stories`) · v2.5.0

Turn a few lines of notes, a memory, or an annual recap into an interactive, offline-ready mobile web story or PC widescreen showcase. Ships with **10 mobile templates**, **4 PC widescreen themes** (Cinema, Luminous, Kinetic, Editorial with 21:9 ultrawide full-bleed), **2 bespoke fitness editions**, and **3 double-sided 3D keepsake demos**—zero accounts, zero backend APIs, zero external runtime scripts.

> **Live Demo:** **[Open Interactive Gallery →](https://bestsu0921.github.io/suu-year-in-stories/)**　｜　Or download the repo and open [examples/index.html](examples/index.html) offline.

## Preview

### 1. Templates & 3D Figurine

<p align="center">
  <img src="examples/preview-posters.jpg" alt="10 general templates and shareable posters" width="100%" />
</p>
<p align="center">
  <img src="examples/preview-styles.jpg" alt="Three distinct covers from the same 3 lines of reading notes" width="49%" />
  <img src="examples/preview-crystal.jpg" alt="Rotatable 3D figurine, display dome, and partner snapshot" width="49%" />
</p>

### 2. 68-Second Interactive Film (Silent Demo)

https://github.com/user-attachments/assets/0dbe9fe2-9c9f-466a-a84d-d0b587b28cb7

*Full 10-chapter continuous run above. Launch the **[live interactive edition](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html)** to jump chapters, switch seasons, or preview shorter branches (68s / 40s / 12s).*

### 3. Featured Live Demos

| Demo | Highlights | Links |
| --- | --- | --- |
| **PC Widescreen Suite (4 Themes)** | Cinema / Luminous / Kinetic / Editorial for 16:9 & 21:9 ultrawide decks with speed toggle & copy gate | [Live](https://bestsu0921.github.io/suu-year-in-stories/examples/widescreen.html) · [Local](examples/widescreen.html) |
| **Crystal Keepsake** | Rotatable 3D figurine, partner high-five, weight-plate stack (8 profiles, up to 8 scenes) | [Live](https://bestsu0921.github.io/suu-year-in-stories/examples/crystal.html) · [Local](examples/crystal.html) |
| **Interactive Film (68s)** | 10-chapter movie with auto-branching for sparse profiles & silent MP4 export | [Live](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html) · [Local](examples/film.html) |
| **Template Studio** | Compare 3 styles from the same data, edit live, export standalone offline H5 + posters | [Live](https://bestsu0921.github.io/suu-year-in-stories/examples/studio.html) · [Local](examples/studio.html) |
| **3D Keepsakes** | Draggable double-sided WebGL books & records with static fallback | [Reading](https://bestsu0921.github.io/suu-year-in-stories/examples/reading.html) · [Travel](https://bestsu0921.github.io/suu-year-in-stories/examples/travel.html) · [Listening](https://bestsu0921.github.io/suu-year-in-stories/examples/listening.html) |
| **Night Express & Company** | 7s rain-night train opening; 1 dataset told for customers, staff, or leadership | [Cinema](https://bestsu0921.github.io/suu-year-in-stories/examples/cinema.html) · [Company](https://bestsu0921.github.io/suu-year-in-stories/examples/company.html) |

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
