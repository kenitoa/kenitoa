# 프로필 자료와 유지 관리

루트 `README.md`는 GitHub 프로필 소개이고 `docs/index.html`은 GitHub Pages에서 여는 3D 작업실이다. 두 화면의 CRT와 디스켓은 `docs/model.js`에서 정의한다. 화면에 뜨는 캠퍼스 지도, 도서, 리듬 레인은 각 프로젝트를 위해 그린 일러스트다.

## 프로젝트 자료

| 프로젝트 | 공개 근거 |
| --- | --- |
| 3D Campus | [소스](https://github.com/kenitoa/-3D-)와 [검증 기록](https://github.com/kenitoa/-3D-/blob/main/docs/validation.md)에 3D·2D·문자 탐색과 화면 캡처가 있다. |
| AI Librarian Agent | [README](https://github.com/kenitoa/AI-Librarian-Agent), [CMD 시연](https://youtu.be/6JLd9IuQius), [실모델 검증 코드](https://github.com/kenitoa/AI-Librarian-Agent/blob/main/validate_live.py)에서 수업 자료 11권의 검색과 프로세스 내 이용자별 기억을 확인할 수 있다. |
| MuWorld | [저장소](https://github.com/kenitoa/MuWorld)와 [이전 버전 검증 기록](https://github.com/kenitoa/MuWorld/blob/version-2/front%20interface/docs/quality-validation.md)을 연결한다. 곡 선택 화면은 해당 버전에 공개한 캡처다. |
| Local AI | [초기 UI 기록](../assets/local-ai.png)은 당시 공개된 웹 소스를 정적 서버로 연 화면이다. 2026년 12월 6일 기존 저장소 주소와 공개 API가 모두 HTTP 404를 반환해 프로필에서는 이 캡처로 연결한다. |
| CozyNote | [저장소](https://github.com/kenitoa/CozyNote)와 [카페 개편 문서](https://github.com/kenitoa/CozyNote/blob/main/docs/cafe-redesign.md)를 연결한다. [초기 화면](../assets/cozynote.png)은 프로젝트 README에 공개한 첨부 이미지다. |

프로젝트 설명과 검증 범위는 연결한 자료를 기준으로 편집한다. 실제 프로젝트 화면과 실행 기록은 README의 ‘실제 프로젝트 화면과 시연 보기’에서 열 수 있다.

## 실행과 수정

저장소 루트에서 Python 3로 정적 서버를 시작하고 [로컬 작업실](http://127.0.0.1:4178/)을 연다.

```sh
python -m http.server 4178 --bind 127.0.0.1 --directory docs
```

- `docs/model.js`에서 본체와 디스켓 형상, 재질, 기본 시점과 화면 자산을 편집한다. `docs/media/campus.svg`, `librarian.svg`, `muworld.svg`는 직접 편집하는 원본이다.
- `docs/webgl.js`가 모델과 화면을 그리고 `docs/workstation.js`가 터치·키보드 입력과 프로젝트 주소를 처리한다. `#campus`, `#librarian`, `#muworld`는 README에서 방문하거나 공유할 수 있는 주소다.
- 프로젝트 문구와 링크는 `README.md`와 `docs/index.html`에서 편집한다. JavaScript를 끈 브라우저에서도 링크와 설명을 읽을 수 있다. WebGL 초기화 실패와 컨텍스트 손실 시 같은 모델의 SVG가 표시된다.
- 데스크톱·모바일 표지, 대체 그림, `assets/project-disk.stl`, README의 `model:start` 블록은 생성물이다. 모델이나 화면 원본을 바꾼 뒤 Node.js 22.13 이상에서 아래 명령을 실행한다. npm 패키지는 개발·검증용이며 Pages에는 `docs/`의 정적 파일만 필요하다.

```sh
npm ci
npm run build
npm run build -- --check
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:browser
python scripts/check-profile.py
```

`--check`는 저장된 생성물과 원본을 대조한다. 링크 검사에 `--offline`을 추가하면 파일, 페이지 앵커, 프로젝트 주소만 검사한다. GitHub는 Markdown의 ASCII STL 코드 블록과 별도 `.stl` 파일에 기본 3D 뷰어를 제공한다. [GitHub 공식 문서](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams#creating-stl-3d-models)

### SVG 출력 확인

2026년 12월 6일 Chrome에서 원본 크기와 배율 1로 렌더링해 비교한 결과다. SVG를 다시 만들면 동일한 크기의 무손실 PNG와 비교할 수 있다.

| 자산 | PNG 크기 | SVG 바이트 | PNG 바이트 |
| --- | ---: | ---: | ---: |
| PC용 표지 | 1200 × 476 | 39,782 | 136,036 |
| 모바일용 표지 | 600 × 654 | 39,389 | 119,968 |
| 작업실 대체 그림 | 552 × 434 | 41,398 | 43,774 |
| 캠퍼스 화면 | 320 × 204 | 1,934 | 8,614 |
| 도서 화면 | 320 × 204 | 1,578 | 6,262 |
| 리듬 화면 | 320 × 204 | 1,216 | 6,068 |

## 갱신과 배포

`python scripts/refresh-profile.py`는 AI Librarian Agent, CozyNote, 3D Campus의 공개 push 날짜와 릴리스를 조회한다. 세 조회가 모두 끝나면 README의 `metadata:start` 블록을 교체한다. 날짜는 GitHub 저장소의 메타데이터를 가리킨다.

`.github/workflows/profile.yml`은 pull request와 `main` 반영 시 모델·생성물·내부 링크를 검사한다. 매주 월요일과 수동 실행 시에는 메타데이터도 갱신하고 공개 링크를 확인한 뒤 갱신된 README를 커밋한다.

GitHub 프로필은 `main`의 루트 README를 읽는다. 기존 [Pages 주소](https://kenitoa.github.io/kenitoa/)에서는 `docs/`의 정적 파일을 제공한다. 반영 전에 생성물과 소스를 같은 변경에 포함한다. 복구 시에는 해당 변경을 되돌려 두 화면의 모델 버전을 함께 맞춘다. 런타임 환경 변수와 데이터베이스는 사용하지 않는다.
