<picture>
  <source media="(max-width: 650px)" srcset="assets/profile-compact.webp">
  <img src="assets/profile.webp" width="100%" alt="kenitoa · Software Developer">
</picture>

# 개발자 김동민

**그림을 캐릭터로, 블록을 웹사이트로.**<br>
웹과 Windows에서 창작 도구와 게임을 만듭니다. 캐릭터의 말투를 살리는 로컬 AI부터 1ms 차이로 등급이 갈리는 리듬 게임 판정까지 구현했습니다.

**경력**　IMT Group (구 라인즈그룹) · 2026.07.15&nbsp;–&nbsp;2026.10.30

[전체 저장소](https://github.com/kenitoa?tab=repositories&type=public) · [개발 블로그](https://kiseno3231.tistory.com/)

## 바로 체험하기

<table>
  <tr>
    <th width="50%" align="left">
      <a href="https://2dsketcher-promotion.vercel.app/"><img src="assets/sketcher.webp" width="100%" alt="2DSketcher에서 원화와 메시 비교하기"></a><br>
      2DSketcher
    </th>
    <th width="50%" align="left">
      <a href="https://hanshin-campus.vercel.app/"><img src="assets/campus.webp" width="100%" alt="한신대학교 3D 캠퍼스 열기"></a><br>
      3D Campus
    </th>
  </tr>
  <tr>
    <td valign="top">슬라이더로 AI 캐릭터 루미의 원화와 메시를 비교해 보세요.</td>
    <td valign="top">한신대학교 캠퍼스에서 <b>장공관</b>을 검색하고 건물을 둘러보세요.</td>
  </tr>
  <tr>
    <td><a href="https://2dsketcher-promotion.vercel.app/">원화 비교</a> · <a href="https://github.com/kenitoa/V-Sketcher" title="2DSketcher 저장소">코드</a></td>
    <td><a href="https://hanshin-campus.vercel.app/">3D 탐색</a> · <a href="https://github.com/kenitoa/-3D-" title="3D Campus 저장소">코드</a></td>
  </tr>
</table>

<details>
<summary><strong>AI 대화 기록과 3D 모델 관리 방법</strong></summary>

**2DSketcher** · `Electron` `TypeScript` `Qwen`

그림 한 장에 말투와 성격을 더해 PC에서 캐릭터와 대화하는 앱입니다. 움직임과 대사 자막을 OBS로 보낼 수도 있습니다. 대화가 길어지면 답변에 필요한 공간을 먼저 확보하고, 이전 질문과 답변을 오래된 순서대로 한 쌍씩 덜어냅니다.

[대화 길이 관리](https://github.com/kenitoa/V-Sketcher/blob/main/apps/desktop/character-chat.ts#L22-L39) · [응답 처리](https://github.com/kenitoa/V-Sketcher/blob/main/apps/desktop/character-chat.ts#L159) · [초기 편집 화면](https://github.com/kenitoa/V-Sketcher/blob/main/evidence/phase10/release-editor-compact.png)

**3D Campus** · `Babylon.js` `TypeScript`

건물이 카메라에서 얼마나 멀리 있는지, 화면을 얼마나 차지하는지에 따라 모델의 정밀도를 정합니다. 확대할 때와 축소할 때의 전환 기준을 다르게 둬서 경계 근처에서 모델이 반복해서 바뀌는 현상을 줄였습니다.

[모델 선택 코드](https://github.com/kenitoa/-3D-/blob/main/src/scene/model-loader.ts#L79-L89) · [캠퍼스 모델링 과정](https://kiseno3231.tistory.com/768)

</details>

## 코드로 보는 설계

<a href="https://github.com/kenitoa/MuWorld"><img align="right" width="32%" src="assets/muworld.webp" alt="MuWorld 저장소"></a>

### [MuWorld](https://github.com/kenitoa/MuWorld)

<kbd>D</kbd> <kbd>F</kbd> <kbd>J</kbd> <kbd>K</kbd> 네 키로 연주하는 리듬 게임입니다. 입력 기록을 보며 놓친 구간을 다시 연습합니다.

`C#` `WPF` `WASAPI`

<details>
<summary><strong>20ms 늦게 눌러도 PERFECT일까요?</strong></summary>

**네.** 기본 판정에서 노트와의 시각 차이가 정확히 20ms이면 `PERFECT`, 21ms이면 `GREAT`입니다. 1배속에 입력 보정 0ms일 때의 예입니다.

키보드 입력은 별도 스레드에서 받습니다. 먼저 누른 키의 신호가 뒤늦게 도착하면 입력 기록을 실제로 누른 시각순으로 정렬해 판정을 다시 계산합니다.

[판정 범위](https://github.com/kenitoa/MuWorld/blob/main/native/MuWorld.Native/Core/RhythmEngine.cs#L9-L14) · [경계값 비교](https://github.com/kenitoa/MuWorld/blob/main/native/MuWorld.Native/Core/RhythmEngine.cs#L93-L100) · [입력 순서 복원](https://github.com/kenitoa/MuWorld/blob/main/native/MuWorld.Native/Core/RhythmEngine.cs#L177-L192)

</details>

<a href="https://github.com/kenitoa/automade-web-site"><img align="left" width="32%" src="assets/automade.webp" alt="Automade 저장소"></a>

### [Automade](https://github.com/kenitoa/automade-web-site)

블록을 조립해 만든 사이트를 소스와 서버까지 함께 내보내는 웹 편집기입니다.

`React` `Node.js` `SQLite`

> **미리보기의 문의도 저장될까요?**
>
> 편집기와 완성된 사이트는 같은 React 코드로 화면을 그립니다. 미리보기에서 보낸 문의는 저장하지 않고, 실제 사이트에서만 SQLite에 기록합니다.

[Automade의 공통 렌더링 코드 보기](https://github.com/kenitoa/automade-web-site/blob/main/src/runtime/SiteApp.tsx)

## 다른 작업

| 저장소 | 구현한 기능 |
| --- | --- |
| [CozyNote](https://github.com/kenitoa/CozyNote) | 덮어쓴 메모를 최근 30개 버전 중 하나로 복원합니다. |
| [AI Librarian Agent](https://github.com/kenitoa/AI-Librarian-Agent) | 예제 도서 11권을 검색하고 앱 실행 중 이용자별 취향을 기억합니다. |
| [War-Achive](https://github.com/kenitoa/War-Achive) | 지도와 연표로 전쟁 기록을 찾고 출처와 이용 조건을 확인합니다. |

## 개발 기록

- **3D** · [한신대학교 캠퍼스를 모델링한 과정](https://kiseno3231.tistory.com/768)
- **React** · [memo, useMemo, useCallback은 언제 쓸까?](https://kiseno3231.tistory.com/849)
- **Vue** · [provide/inject와 Pinia로 상태를 나누는 방법](https://kiseno3231.tistory.com/852)
