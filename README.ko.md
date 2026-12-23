[简体中文](README.md) | [English](README.en.md) | [日本語](README.ja.md) | **한국어**

# 年迹 · Year in Stories (`suu-year-in-stories`) · v2.5.0

몇 줄의 메모, 소중한 순간, 혹은 연간 데이터를 오프라인에서도 바로 열리는 모바일 인터랙티브 연말 리포트 H5로 만들어 주는 AI Agent Skill입니다. **범용 템플릿 10종**, **피트니스 특화 에디션 2종**(68초 인터랙티브 필름 · 360° 회전 3D 피규어), **양면 3D 컬렉션 3종**을 포함하며 계정, 백엔드, 외부 스크립트가 전혀 필요 없습니다.

> **온라인 데모:** **[인터랙티브 갤러리 열기 →](https://bestsu0921.github.io/suu-year-in-stories/)**　｜　압축 해제 후 [examples/index.html](examples/index.html) 오프라인 실행 가능.

## 미리보기

### 1. 범용 템플릿 10종 & 3D 피규어

<p align="center">
  <img src="examples/preview-posters.jpg" alt="범용 템플릿 10종 및 공유용 포스터 미리보기" width="100%" />
</p>
<p align="center">
  <img src="examples/preview-styles.jpg" alt="같은 3줄 독서 기록으로 자동 생성한 3가지 표지" width="49%" />
  <img src="examples/preview-crystal.jpg" alt="3D 회전 피규어, 컬렉션 돔, 파트너 하이파이브 포스터" width="49%" />
</p>

### 2. 68초 인터랙티브 필름 (무음 데모)

https://github.com/user-attachments/assets/0dbe9fe2-9c9f-466a-a84d-d0b587b28cb7

*10개 챕터 전체 연속 재생 영상입니다. **[라이브 인터랙티브 버전](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html)** 에서 챕터 이동, 계절 전환, 기록량별 자동 분기(68초 / 40초 / 12초)를 직접 체험할 수 있습니다.*

### 3. 라이브 데모 목록

| 데모 | 주요 기능 | 링크 |
| --- | --- | --- |
| **PC 와이드스크린 4종** | Cinema / Luminous / Kinetic / Editorial (16:9 & 21:9 울트라와이드 · 배속 재생) | [체험](https://bestsu0921.github.io/suu-year-in-stories/examples/widescreen.html) · [로컬](examples/widescreen.html) |
| **크리스탈 컬렉션** | 360° 회전 3D 피규어, 하이파이브, 원판 수집과 기념 포스터 (최대 8막) | [체험](https://bestsu0921.github.io/suu-year-in-stories/examples/crystal.html) · [로컬](examples/crystal.html) |
| **68초 인터랙티브 필름** | 기록량에 따른 자동 분기(68초 / 40초 / 12초) 및 무음 MP4 내보내기 | [체험](https://bestsu0921.github.io/suu-year-in-stories/examples/film.html) · [로컬](examples/film.html) |
| **스튜디오 & 편집기** | 동일 데이터 3안 비교, 즉시 편집, 오프라인 단일 H5·포스터 내보내기 | [체험](https://bestsu0921.github.io/suu-year-in-stories/examples/studio.html) · [로컬](examples/studio.html) |
| **양면 3D 컬렉션** | 드래그로 뒤집는 WebGL 기념집 (정적 폴백 지원) | [독서](https://bestsu0921.github.io/suu-year-in-stories/examples/reading.html) · [여행](https://bestsu0921.github.io/suu-year-in-stories/examples/travel.html) · [음악](https://bestsu0921.github.io/suu-year-in-stories/examples/listening.html) |
| **야간열차 · 기업 연보** | 7초 시네마틱 오프닝 / 고객·팀원·경영진별 3가지 관점 전환 | [야간열차](https://bestsu0921.github.io/suu-year-in-stories/examples/cinema.html) · [기업](https://bestsu0921.github.io/suu-year-in-stories/examples/company.html) |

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
