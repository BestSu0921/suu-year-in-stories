[简体中文](README.md) | [English](README.en.md) | [日本語](README.ja.md) | **한국어**

# 年迹 · Year in Stories (`suu-year-in-stories`) · v2.4.0

몇 줄의 메모, 소중한 순간, 혹은 연간 데이터를 오프라인에서도 바로 열리는 모바일 인터랙티브 연말 리포트 H5로 만들어 주는 AI Agent Skill입니다. **범용 템플릿 10종**, **피트니스 특화 에디션 2종**(68초 인터랙티브 필름 · 360° 회전 3D 피규어), **양면 3D 컬렉션 3종**을 포함하며 계정, 백엔드, 외부 스크립트가 전혀 필요 없습니다.

**온라인 데모** — 다운로드 없이 브라우저에서 바로 체험해 보세요: **[인터랙티브 갤러리 열기](https://bestsu0921.github.io/suu-year-in-stories/)** (오프라인으로 보려면 압축 해제 후 [examples/index.html](examples/index.html) 실행).

<p align="center">
  <img src="examples/preview-posters.jpg" alt="범용 템플릿 10종 및 공유용 포스터 미리보기" width="100%" />
</p>
<p align="center">
  <img src="examples/preview-styles.jpg" alt="같은 3줄 독서 기록으로 자동 생성한 3가지 표지" width="49%" />
  <img src="examples/preview-crystal.jpg" alt="3D 회전 피규어, 컬렉션 돔, 파트너 하이파이브 포스터" width="49%" />
</p>
<p align="center">
  <a href="https://bestsu0921.github.io/suu-year-in-stories/examples/film.html">
    <img src="examples/preview-film.gif" alt="68초 인터랙티브 필름 하이라이트 (클릭하여 라이브 데모 실행)" width="320" />
  </a>
  <br />
  <sub><em>68초 인터랙티브 필름 하이라이트 (위 미리보기를 클릭하면 직접 조작할 수 있는 라이브 데모가 열립니다)</em></sub>
</p>

### 주요 라이브 데모

- **[크리스탈 컬렉션 (3D 피규어)](https://bestsu0921.github.io/suu-year-in-stories/examples/crystal.html)** ([로컬](examples/crystal.html)) — 손가락으로 돌려 보는 3D 피규어, 파트너 하이파이브, 원판 수집과 기념 포스터 저장.
- **[68초 인터랙티브 필름](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html)** ([로컬](examples/film.html)) — 우측 상단 재생 버튼으로 10개 챕터 68초 연속 감상. 기록이 적은 사용자는 40초 / 12초로 자동 분기되며 무음 MP4 내보내기 지원.
- **[템플릿 스튜디오 & 편집기](https://bestsu0921.github.io/suu-year-in-stories/examples/studio.html)** ([로컬](examples/studio.html)) — 같은 데이터로 3가지 시안을 나란히 비교·편집하고 단일 오프라인 HTML과 공유 포스터를 바로 내보내기.
- **[독서록](https://bestsu0921.github.io/suu-year-in-stories/examples/reading.html) · [여행록](https://bestsu0921.github.io/suu-year-in-stories/examples/travel.html) · [음악록](https://bestsu0921.github.io/suu-year-in-stories/examples/listening.html)** ([로컬](examples/reading.html)) — 드래그로 뒤집는 양면 WebGL 컬렉션 (정적 폴백 지원).
- **[야간열차](https://bestsu0921.github.io/suu-year-in-stories/examples/cinema.html) · [기업 연보 (3가지 관점)](https://bestsu0921.github.io/suu-year-in-stories/examples/company.html)** ([로컬](examples/cinema.html)) — 7초 시네마틱 오프닝과 고객·팀원·경영진별 관점 전환.

## 빠른 시작

### 1. AI 어시스턴트에 Skill 설치 (추천)

Claude Code, Codex, Cursor, Antigravity 등 Agent Skills 호환 도구에서 한 줄로 설치할 수 있습니다:

```sh
npx skills add BestSu0921/suu-year-in-stories
```

또는 저장소를 내려받아 루트의 [SKILL.md](SKILL.md)를 유지한 채 스킬 폴더에 넣고 아래처럼 요청하세요:

> `$suu-year-in-stories`로 모바일 연말 독서 리포트를 만들어 줘. 올해 완독 12권, 재독 2권, 4월에 지하철에서 책에 빠져 한 정거장 지나친 기억이 있어. 먼저 클릭해 볼 수 있는 3가지 시안과 가장 추천하는 이유를 알려줘. 없는 수치는 지어내지 마.

### 2. CLI 단독 빌드 (Python 3.9+ 표준 라이브러리만 사용)

```sh
python scripts/keepsake.py assets/records/reading.json -o out/book.html
python scripts/keepsake.py assets/records/reading.json --public --max-kib 96 -o out/public.html
python scripts/build.py assets/samples/travel.json --theme breeze -o out/trip.html
python scripts/build.py assets/samples/company.json --guide --picks form,trail,cinema -o out/choose.html
python scripts/sports.py --theme crystal --member man -o out/figure.html
python scripts/sports.py --theme film --member full -o out/movie.html
```

## 개인정보 및 라이선스

일반 내보내기 HTML에는 입력 데이터가 그대로 포함됩니다. 외부 공유 시에는 `build.py` / `keepsake.py`의 `--public` 옵션으로 비공개 항목을 제외하세요. 기본 샘플은 모두 가상 데이터입니다.

코드는 [MIT](LICENSE) 라이선스이며, 포함된 폰트는 각각의 SIL OFL 1.1 라이선스를 따릅니다. 자세한 내용은 [NOTICE.md](NOTICE.md) 및 [CHANGELOG.md](CHANGELOG.md)를 참고하세요.
