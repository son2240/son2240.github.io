# son2240.github.io

[![check](https://github.com/son2240/son2240.github.io/actions/workflows/check.yml/badge.svg)](https://github.com/son2240/son2240.github.io/actions/workflows/check.yml)

AI로 다른 분야의 문제를 푸는 연구와 도구를 모은 사이트. 지금은 예시 · 실험용. HTML, CSS, JavaScript만 사용, 빌드 과정 없음.

**https://son2240.github.io** (영어: https://son2240.github.io/?lang=en)

![첫 화면. AI for X라는 글자 옆에서 점들이 모여 X를 만드는 모습](assets/og-image.png)

- 첫 방문은 브라우저 언어에 맞춰 한국어나 영어, 오른쪽 위 버튼으로 전환
- 첫 화면의 점은 확산 모델(DDPM)의 식 `x_t = √ᾱ_t · x_0 + √(1−ᾱ_t) · ε`대로 이동. 구현은 [`assets/hero.js`](assets/hero.js)

## 내용 고치기

글은 전부 [`content.js`](content.js) 한 곳에 저장. [사이트 편집기](https://github.com/son2240/site-editor)로 이 폴더를 열어 클릭해서 고치거나 파일을 직접 수정.

- 글은 `{ "ko": "한국어", "en": "English" }`로 두 언어를 함께 작성. 한쪽이 비어 있으면 다른 쪽 표시
- 맨 위의 안내 띠는 `notice`. 두 언어를 모두 비우면 사라짐. 아주 없앨 때는 `index.html`과 `projects/*/index.html`의 `<p class="notice" …>` 줄도 삭제(남겨 두면 `content.js`를 읽기 전에 잠깐 표시)
- 이력서는 `assets/cv.pdf`로 넣고 `profile.cv`에 `"assets/cv.pdf"`를 적으면 링크 생성
- 제목이나 요약을 바꾸면 그 페이지 `<head>`의 `title`, `description`, `og:` 값도 함께 수정. 링크 미리보기와 검색 로봇은 `content.js`를 읽지 않음

### 프로젝트 하나의 구조

| 칸 | 쓰이는 곳 |
|---|---|
| `slug` | 상세 페이지 주소. `projects/<slug>/index.html` 필요 |
| `x` | 첫 화면에서 X 자리에 넣을 말 (선택) |
| `kind` | 첫 화면의 묶음 제목 (연구, 도구) |
| `title`, `summary` | 첫 화면과 상세 페이지 (필수) |
| `cover`, `metrics`, `links` | 첫 화면과 상세 페이지 (선택) |
| `problem`, `story[].body`, `role` | 상세 페이지의 목록. 한 줄에 사실 하나 (선택) |
| `tags`, `period` | 상세 페이지 (선택) |

그림(`cover`, `story[].figure`)은 다섯 가지.

| `type` | 무엇 |
|---|---|
| `image` | 사진이나 화면. `src`, `alt`, `w`, `h` |
| `flow` | 단계가 이어지는 그림. `steps`마다 `label`, `note`, 멈출 수 있는 지점이면 `stop` |
| `interval` | 차이와 신뢰구간. `rows`마다 `value`, `lo`, `hi` |
| `dumbbell` | 두 방법을 줄마다 비교 (로그 눈금) |
| `hud` | LENS 안경 화면 |

새 프로젝트를 만들 때:

1. `projects/`의 폴더 하나 복사
2. `data-project`와 `<head>`의 `title`, `description`, `canonical`, `og:` 값, JSON-LD 수정
3. `sitemap.xml`에 주소 추가
4. 아래 `check.mjs`로 빠뜨린 곳 확인

## 확인하기

http://localhost:8765 에서 사이트 열기:

```bash
python3 -m http.server 8765
```

`content.js`의 형식, 빠진 번역, 없는 파일과 페이지, `content.js`와 어긋난 `<head>` 찾기 (push할 때마다 GitHub Actions에서도 실행):

```bash
node tools/check.mjs
```

## 배포

`main`에 push하면 1–2분 뒤 반영. 사이트 편집기의 **공개하기**도 같은 방식.

공개 저장소이므로 비공개 저장소 링크, 학번, 전화번호, 비밀값은 넣지 않기.
