<picture>
  <source media="(max-width: 650px)" srcset="assets/profile-compact.webp">
  <img src="assets/profile.webp" width="100%" alt="kenitoa · Software Developer">
</picture>

# 개발자 김동민

**그림을 캐릭터로, 블록을 웹사이트로.**<br>
웹과 Windows에서 창작 도구와 게임을 만듭니다. React 기반 웹 편집기부터 로컬 AI와의 대화 기능, C# 리듬 게임의 입력 판정까지 직접 구현했습니다.

[전체 저장소](https://github.com/kenitoa?tab=repositories&type=public) · [개발 블로그](https://kiseno3231.tistory.com/) · [캠퍼스 데모](https://hanshin-campus.vercel.app/)

## 대표 프로젝트

<p align="center">
  <a href="https://github.com/kenitoa/V-Sketcher"><img src="assets/sketcher.webp" width="23%" alt="2DSketcher 저장소"></a>
  <a href="https://github.com/kenitoa/automade-web-site"><img src="assets/automade.webp" width="23%" alt="Automade 저장소"></a>
  <a href="https://github.com/kenitoa/-3D-"><img src="assets/campus.webp" width="23%" alt="3D Campus 저장소"></a>
  <a href="https://github.com/kenitoa/MuWorld"><img src="assets/muworld.webp" width="23%" alt="MuWorld 저장소"></a>
</p>

**[2DSketcher](https://github.com/kenitoa/V-Sketcher)** · 그림 한 장으로 만든 캐릭터와 PC에서 대화합니다.

**[Automade](https://github.com/kenitoa/automade-web-site)** · 블록을 조립해 독립 실행형 웹사이트를 만듭니다.

**[3D Campus](https://github.com/kenitoa/-3D-)** · 한신대학교 캠퍼스를 둘러보고 건물 안까지 탐색합니다.

**[MuWorld](https://github.com/kenitoa/MuWorld)** · 네 개의 키로 연주하고 놓친 구간을 다시 연습합니다.

<details>
<summary><strong>프로젝트별 구현 과정과 코드</strong></summary>

### 2DSketcher · 로컬 AI

`Electron` `TypeScript` `Qwen`

캐릭터의 성격과 말투를 그림과 함께 저장합니다. 대화할 때는 이전 대화와 캐릭터 설정을 PC에서 실행하는 모델에 전달합니다. 움직임과 대사 자막을 OBS 방송 화면으로 보낼 수도 있습니다.

[대화 처리 코드](https://github.com/kenitoa/V-Sketcher/blob/main/apps/desktop/character-chat.ts#L159) · [초기 편집 화면](https://github.com/kenitoa/V-Sketcher/blob/main/evidence/phase10/release-editor-compact.png)

### Automade Website Studio · 웹 편집기

`React` `Node.js` `SQLite`

편집기와 미리보기, 내보낸 사이트가 같은 React 코드로 화면을 그립니다. 미리보기에서 폼을 테스트할 때는 입력값이 실제 사이트에 저장되지 않도록 처리했습니다.

[공통 렌더링 코드](https://github.com/kenitoa/automade-web-site/blob/main/src/runtime/SiteApp.tsx)

### 3D Campus · 공간 탐색

`Babylon.js` `TypeScript`

카메라와의 거리와 건물이 화면에서 차지하는 비율에 따라 모델의 정밀도를 바꿉니다. 경계 근처에서 카메라가 조금씩 움직일 때 모델이 계속 바뀌지 않도록 전환 기준에 여유를 뒀습니다.

[모델 선택 코드](https://github.com/kenitoa/-3D-/blob/main/src/scene/model-loader.ts#L79-L89) · [3D 모델링 기록](https://kiseno3231.tistory.com/768)

### MuWorld · 리듬 게임

`C#` `WPF` `WASAPI`

키보드 입력은 별도 스레드에서 받습니다. 키를 누른 시각과 노트의 시각을 비교해 판정하고, 긴 노트는 키를 뗀 시각까지 확인합니다.

[입력 판정 코드](https://github.com/kenitoa/MuWorld/blob/main/native/MuWorld.Native/Core/RhythmEngine.cs#L147-L192)

</details>

<details>
<summary><strong>개발 경험과 다른 작업</strong></summary>

**IMT Group** (구 라인즈그룹) · 2026.07.15 – 2026.10.30

사용자가 작업을 멈췄다가 돌아왔을 때 어떻게 이어갈 수 있을지도 고민합니다.

- **[CozyNote](https://github.com/kenitoa/CozyNote)** · JavaFX와 SQLite로 만든 메모 앱에서 최근 30개 버전까지 복원합니다.
- **[AI Librarian Agent](https://github.com/kenitoa/AI-Librarian-Agent)** · 예제 도서 11권을 검색하고 프로그램 실행 중에 이용자별 독서 취향을 기억합니다.
- **[War-Achive](https://github.com/kenitoa/War-Achive)** · 지도와 연표로 전쟁 기록을 찾고 원자료의 출처와 이용 조건을 확인합니다.

</details>

<details>
<summary><strong>개발 기록</strong></summary>

- [한신대학교 3D 모델링](https://kiseno3231.tistory.com/768)
- [React.memo, useMemo, useCallback의 차이와 렌더링 최적화](https://kiseno3231.tistory.com/849)
- [Vue의 provide/inject와 Pinia, 상태 관리 구조](https://kiseno3231.tistory.com/852)

</details>
