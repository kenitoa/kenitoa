<!DOCTYPE html>
<html lang="ko">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<div id="portfolio">

<div id="start">
<a name="start"></a>
<a id="cover" href="https://kenitoa.github.io/kenitoa/">
  <picture>
    <source media="(max-width: 520px)" srcset="https://raw.githubusercontent.com/kenitoa/kenitoa/ebe80b73c90f730996e993869eda55b882984452/docs/media/profile-mobile.svg">
    <img src="https://raw.githubusercontent.com/kenitoa/kenitoa/ebe80b73c90f730996e993869eda55b882984452/docs/media/profile.svg" width="100%" alt="Kenitoa’s Workstation · 디스켓을 바꿔 끼우는 3D 작업실 열기">
  </picture>
</a>
<h1>김동민 <sub>kenitoa</sub></h1>
<p>웹과 Windows에서 그래픽 도구와 게임을 만듭니다.</p>
<p id="contact"><a href="https://kenitoa.github.io/kenitoa/">3D 작업실</a> · <a href="https://github.com/kenitoa?tab=repositories&amp;type=public">저장소</a> · <a href="https://kiseno3231.tistory.com/">블로그</a> · <a href="https://kiseno3231.tistory.com/guestbook">방명록</a></p>
<p id="picker"><strong>미리보기나 흐름도 아래의 작품명을 눌러 보세요.</strong></p>
<p id="covers" align="center">
<a href="#campus" aria-label="3D Campus"><img width="33%" src="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-refinement-public.png" alt="3D Campus · 장공관을 가까이서 본 화면"></a>
<a href="#sketch" aria-label="2DSketcher"><img id="lumi" width="23%" src="https://raw.githubusercontent.com/kenitoa/V-Sketcher/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/Guide/lumi.webp" alt="2DSketcher · 보라색 머리의 예제 캐릭터 루미"></a>
<a href="#rhythm" aria-label="MuWorld"><img width="41%" src="https://raw.githubusercontent.com/kenitoa/MuWorld/b5e6999e4d2738fcf4a6eb0f36e703b9e1215d4d/media/image.png" alt="MuWorld · 버전 2의 곡 선택 화면"></a>
</p>
<div id="paths">

```mermaid
flowchart LR
  accTitle: 김동민의 프로젝트 안내
  accDescr: 캠퍼스 탐색은 3D Campus, 캐릭터 편집은 2DSketcher, 리듬 게임은 MuWorld, 웹 제작은 Automade로 이어집니다.
  me(["김동민"])
  me --> x0["캠퍼스 둘러보기"] --> campus(["3D Campus"])
  me --> x1["그림 움직이기"] --> sketch(["2DSketcher"])
  me --> x2["박자 맞추기"] --> rhythm(["MuWorld"])
  me --> x3["사이트 조립하기"] --> automade(["Automade"])
  classDef home fill:#162721,color:#cdf29c,stroke:#729363,stroke-width:2px
  classDef task fill:#faf8ed,color:#24352d,stroke:#9aaa9f
  class me home
  class x0,x1,x2,x3 task
  style campus fill:#c6edaa,color:#153424,stroke:#659b63
  style sketch fill:#e7ceff,color:#452360,stroke:#9770b6
  style rhythm fill:#bddafe,color:#192f60,stroke:#658dc5
  style automade fill:#ffceab,color:#61280d,stroke:#be7953
  linkStyle default stroke:#829b8b,stroke-width:2px
```

</div>
<p id="menu" align="center"><a href="#campus" data-action="캠퍼스 둘러보기"><b>3D Campus</b></a> · <a href="#sketch" data-action="그림 움직이기"><b>2DSketcher</b></a> · <a href="#rhythm" data-action="박자 맞추기"><b>MuWorld</b></a> · <a href="#automade" data-action="사이트 조립하기"><b>Automade</b></a></p>
</div>

<div id="projects">

<div id="campus">
<a name="campus"></a>
<h2>한신대학교 3D 캠퍼스</h2>
<p>처음 만든 지도에서 한신어린이집은 장준하통일관에 너무 가까웠고 방향도 틀렸습니다. 지금은 학교가 공개한 안내 지점과 제가 추정한 건물 외곽을 구분해 표시합니다.</p>
<p><a href="https://hanshin-campus.vercel.app/"><b>캠퍼스 탐색하기</b></a> · <a href="https://kiseno3231.tistory.com/768">첫 모델 제작기</a> · <a href="https://github.com/kenitoa/-3D-">소스 코드</a></p>
<p id="views" align="center">
<a href="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-overview.png"><img width="49%" src="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-overview.png" alt="캠퍼스 전체 조감도 크게 보기" loading="lazy"></a>
<a href="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-interior.png"><img width="49%" src="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-interior.png" alt="산학관 2층 평면도 크게 보기" loading="lazy"></a>
</p>

<div id="model">
<details>
<summary><strong>장공관 3D 모형 돌려 보기</strong></summary>

<p><a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/models/janggong.js#L83-L130">프로젝트의 장공관 모델</a>을 18개 부품으로 단순화했습니다. 실측 모형은 아닙니다.</p>

```stl
solid Janggong
facet normal -1 0 0
 outer loop
  vertex -68 -26 0
  vertex -68 22 0
  vertex -68 22 -2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -68 -26 0
  vertex -68 22 -2
  vertex -68 -26 -2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 68 -26 -2
  vertex 68 22 -2
  vertex 68 22 0
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 68 -26 -2
  vertex 68 22 0
  vertex 68 -26 0
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 68 -26 -2
  vertex 68 -26 0
  vertex -68 -26 0
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 68 -26 -2
  vertex -68 -26 0
  vertex -68 -26 -2
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -68 22 -2
  vertex -68 22 0
  vertex 68 22 0
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -68 22 -2
  vertex 68 22 0
  vertex 68 22 -2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -68 22 -2
  vertex 68 22 -2
  vertex 68 -26 -2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -68 22 -2
  vertex 68 -26 -2
  vertex -68 -26 -2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -68 -26 0
  vertex 68 -26 0
  vertex 68 22 0
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -68 -26 0
  vertex 68 22 0
  vertex -68 22 0
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -12 10
  vertex -41 12 10
  vertex -41 12 0
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -12 10
  vertex -41 12 0
  vertex -41 -12 0
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -12 0
  vertex 41 12 0
  vertex 41 12 10
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -12 0
  vertex 41 12 10
  vertex 41 -12 10
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -12 0
  vertex 41 -12 10
  vertex -41 -12 10
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -12 0
  vertex -41 -12 10
  vertex -41 -12 0
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 12 0
  vertex -41 12 10
  vertex 41 12 10
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 12 0
  vertex 41 12 10
  vertex 41 12 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 12 0
  vertex 41 12 0
  vertex 41 -12 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 12 0
  vertex 41 -12 0
  vertex -41 -12 0
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -12 10
  vertex 41 -12 10
  vertex 41 12 10
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -12 10
  vertex 41 12 10
  vertex -41 12 10
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -12 20
  vertex -41 12 20
  vertex -41 12 11
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -12 20
  vertex -41 12 11
  vertex -41 -12 11
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -12 11
  vertex 41 12 11
  vertex 41 12 20
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -12 11
  vertex 41 12 20
  vertex 41 -12 20
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -12 11
  vertex 41 -12 20
  vertex -41 -12 20
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -12 11
  vertex -41 -12 20
  vertex -41 -12 11
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 12 11
  vertex -41 12 20
  vertex 41 12 20
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 12 11
  vertex 41 12 20
  vertex 41 12 11
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 12 11
  vertex 41 12 11
  vertex 41 -12 11
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 12 11
  vertex 41 -12 11
  vertex -41 -12 11
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -12 20
  vertex 41 -12 20
  vertex 41 12 20
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -12 20
  vertex 41 12 20
  vertex -41 12 20
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -12 31
  vertex -41 12 31
  vertex -41 12 21
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -12 31
  vertex -41 12 21
  vertex -41 -12 21
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -12 21
  vertex 41 12 21
  vertex 41 12 31
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -12 21
  vertex 41 12 31
  vertex 41 -12 31
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -12 21
  vertex 41 -12 31
  vertex -41 -12 31
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -12 21
  vertex -41 -12 31
  vertex -41 -12 21
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 12 21
  vertex -41 12 31
  vertex 41 12 31
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 12 21
  vertex 41 12 31
  vertex 41 12 21
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 12 21
  vertex 41 12 21
  vertex 41 -12 21
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 12 21
  vertex 41 -12 21
  vertex -41 -12 21
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -12 31
  vertex 41 -12 31
  vertex 41 12 31
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -12 31
  vertex 41 12 31
  vertex -41 12 31
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -13 11
  vertex -41 13 11
  vertex -41 13 10
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -13 11
  vertex -41 13 10
  vertex -41 -13 10
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -13 10
  vertex 41 13 10
  vertex 41 13 11
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -13 10
  vertex 41 13 11
  vertex 41 -13 11
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -13 10
  vertex 41 -13 11
  vertex -41 -13 11
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -13 10
  vertex -41 -13 11
  vertex -41 -13 10
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 13 10
  vertex -41 13 11
  vertex 41 13 11
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 13 10
  vertex 41 13 11
  vertex 41 13 10
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 13 10
  vertex 41 13 10
  vertex 41 -13 10
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 13 10
  vertex 41 -13 10
  vertex -41 -13 10
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -13 11
  vertex 41 -13 11
  vertex 41 13 11
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -13 11
  vertex 41 13 11
  vertex -41 13 11
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -13 21
  vertex -41 13 21
  vertex -41 13 20
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -41 -13 21
  vertex -41 13 20
  vertex -41 -13 20
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -13 20
  vertex 41 13 20
  vertex 41 13 21
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 41 -13 20
  vertex 41 13 21
  vertex 41 -13 21
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -13 20
  vertex 41 -13 21
  vertex -41 -13 21
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 41 -13 20
  vertex -41 -13 21
  vertex -41 -13 20
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 13 20
  vertex -41 13 21
  vertex 41 13 21
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -41 13 20
  vertex 41 13 21
  vertex 41 13 20
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 13 20
  vertex 41 13 20
  vertex 41 -13 20
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -41 13 20
  vertex 41 -13 20
  vertex -41 -13 20
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -13 21
  vertex 41 -13 21
  vertex 41 13 21
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -41 -13 21
  vertex 41 13 21
  vertex -41 13 21
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -43 -14 33
  vertex -43 14 33
  vertex -43 14 31
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -43 -14 33
  vertex -43 14 31
  vertex -43 -14 31
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 43 -14 31
  vertex 43 14 31
  vertex 43 14 33
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 43 -14 31
  vertex 43 14 33
  vertex 43 -14 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 43 -14 31
  vertex 43 -14 33
  vertex -43 -14 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 43 -14 31
  vertex -43 -14 33
  vertex -43 -14 31
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -43 14 31
  vertex -43 14 33
  vertex 43 14 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -43 14 31
  vertex 43 14 33
  vertex 43 14 31
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -43 14 31
  vertex 43 14 31
  vertex 43 -14 31
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -43 14 31
  vertex 43 -14 31
  vertex -43 -14 31
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -43 -14 33
  vertex 43 -14 33
  vertex 43 14 33
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -43 -14 33
  vertex 43 14 33
  vertex -43 14 33
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 16 -2 36
  vertex 16 5 36
  vertex 16 5 33
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 16 -2 36
  vertex 16 5 33
  vertex 16 -2 33
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 27 -2 33
  vertex 27 5 33
  vertex 27 5 36
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 27 -2 33
  vertex 27 5 36
  vertex 27 -2 36
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 27 -2 33
  vertex 27 -2 36
  vertex 16 -2 36
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 27 -2 33
  vertex 16 -2 36
  vertex 16 -2 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 16 5 33
  vertex 16 5 36
  vertex 27 5 36
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 16 5 33
  vertex 27 5 36
  vertex 27 5 33
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 16 5 33
  vertex 27 5 33
  vertex 27 -2 33
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 16 5 33
  vertex 27 -2 33
  vertex 16 -2 33
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 16 -2 36
  vertex 27 -2 36
  vertex 27 5 36
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 16 -2 36
  vertex 27 5 36
  vertex 16 5 36
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -60 -11 23
  vertex -60 14 23
  vertex -60 14 0
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -60 -11 23
  vertex -60 14 0
  vertex -60 -11 0
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex -41 -11 0
  vertex -41 14 0
  vertex -41 14 23
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex -41 -11 0
  vertex -41 14 23
  vertex -41 -11 23
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex -41 -11 0
  vertex -41 -11 23
  vertex -60 -11 23
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex -41 -11 0
  vertex -60 -11 23
  vertex -60 -11 0
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -60 14 0
  vertex -60 14 23
  vertex -41 14 23
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -60 14 0
  vertex -41 14 23
  vertex -41 14 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -60 14 0
  vertex -41 14 0
  vertex -41 -11 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -60 14 0
  vertex -41 -11 0
  vertex -60 -11 0
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -60 -11 23
  vertex -41 -11 23
  vertex -41 14 23
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -60 -11 23
  vertex -41 14 23
  vertex -60 14 23
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 41 -11 23
  vertex 41 14 23
  vertex 41 14 0
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 41 -11 23
  vertex 41 14 0
  vertex 41 -11 0
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 60 -11 0
  vertex 60 14 0
  vertex 60 14 23
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 60 -11 0
  vertex 60 14 23
  vertex 60 -11 23
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 60 -11 0
  vertex 60 -11 23
  vertex 41 -11 23
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 60 -11 0
  vertex 41 -11 23
  vertex 41 -11 0
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 41 14 0
  vertex 41 14 23
  vertex 60 14 23
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 41 14 0
  vertex 60 14 23
  vertex 60 14 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 41 14 0
  vertex 60 14 0
  vertex 60 -11 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 41 14 0
  vertex 60 -11 0
  vertex 41 -11 0
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 41 -11 23
  vertex 60 -11 23
  vertex 60 14 23
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 41 -11 23
  vertex 60 14 23
  vertex 41 14 23
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -61 -12 24
  vertex -61 15 24
  vertex -61 15 23
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -61 -12 24
  vertex -61 15 23
  vertex -61 -12 23
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex -41 -12 23
  vertex -41 15 23
  vertex -41 15 24
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex -41 -12 23
  vertex -41 15 24
  vertex -41 -12 24
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex -41 -12 23
  vertex -41 -12 24
  vertex -61 -12 24
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex -41 -12 23
  vertex -61 -12 24
  vertex -61 -12 23
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -61 15 23
  vertex -61 15 24
  vertex -41 15 24
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -61 15 23
  vertex -41 15 24
  vertex -41 15 23
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -61 15 23
  vertex -41 15 23
  vertex -41 -12 23
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -61 15 23
  vertex -41 -12 23
  vertex -61 -12 23
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -61 -12 24
  vertex -41 -12 24
  vertex -41 15 24
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -61 -12 24
  vertex -41 15 24
  vertex -61 15 24
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 41 -12 24
  vertex 41 15 24
  vertex 41 15 23
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 41 -12 24
  vertex 41 15 23
  vertex 41 -12 23
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 61 -12 23
  vertex 61 15 23
  vertex 61 15 24
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 61 -12 23
  vertex 61 15 24
  vertex 61 -12 24
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 61 -12 23
  vertex 61 -12 24
  vertex 41 -12 24
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 61 -12 23
  vertex 41 -12 24
  vertex 41 -12 23
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 41 15 23
  vertex 41 15 24
  vertex 61 15 24
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 41 15 23
  vertex 61 15 24
  vertex 61 15 23
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 41 15 23
  vertex 61 15 23
  vertex 61 -12 23
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 41 15 23
  vertex 61 -12 23
  vertex 41 -12 23
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 41 -12 24
  vertex 61 -12 24
  vertex 61 15 24
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 41 -12 24
  vertex 61 15 24
  vertex 41 15 24
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -14 -21 12
  vertex -14 -12 12
  vertex -14 -12 11
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -14 -21 12
  vertex -14 -12 11
  vertex -14 -21 11
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 14 -21 11
  vertex 14 -12 11
  vertex 14 -12 12
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 14 -21 11
  vertex 14 -12 12
  vertex 14 -21 12
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 14 -21 11
  vertex 14 -21 12
  vertex -14 -21 12
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 14 -21 11
  vertex -14 -21 12
  vertex -14 -21 11
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -14 -12 11
  vertex -14 -12 12
  vertex 14 -12 12
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -14 -12 11
  vertex 14 -12 12
  vertex 14 -12 11
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -14 -12 11
  vertex 14 -12 11
  vertex 14 -21 11
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -14 -12 11
  vertex 14 -21 11
  vertex -14 -21 11
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -14 -21 12
  vertex 14 -21 12
  vertex 14 -12 12
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -14 -21 12
  vertex 14 -12 12
  vertex -14 -12 12
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -10 -18 11
  vertex -10 -17 11
  vertex -10 -17 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -10 -18 11
  vertex -10 -17 2
  vertex -10 -18 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex -9 -18 2
  vertex -9 -17 2
  vertex -9 -17 11
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex -9 -18 2
  vertex -9 -17 11
  vertex -9 -18 11
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex -9 -18 2
  vertex -9 -18 11
  vertex -10 -18 11
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex -9 -18 2
  vertex -10 -18 11
  vertex -10 -18 2
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -10 -17 2
  vertex -10 -17 11
  vertex -9 -17 11
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -10 -17 2
  vertex -9 -17 11
  vertex -9 -17 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -10 -17 2
  vertex -9 -17 2
  vertex -9 -18 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -10 -17 2
  vertex -9 -18 2
  vertex -10 -18 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -10 -18 11
  vertex -9 -18 11
  vertex -9 -17 11
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -10 -18 11
  vertex -9 -17 11
  vertex -10 -17 11
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 9 -18 11
  vertex 9 -17 11
  vertex 9 -17 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 9 -18 11
  vertex 9 -17 2
  vertex 9 -18 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 10 -18 2
  vertex 10 -17 2
  vertex 10 -17 11
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 10 -18 2
  vertex 10 -17 11
  vertex 10 -18 11
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 10 -18 2
  vertex 10 -18 11
  vertex 9 -18 11
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 10 -18 2
  vertex 9 -18 11
  vertex 9 -18 2
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 9 -17 2
  vertex 9 -17 11
  vertex 10 -17 11
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 9 -17 2
  vertex 10 -17 11
  vertex 10 -17 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 9 -17 2
  vertex 10 -17 2
  vertex 10 -18 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 9 -17 2
  vertex 10 -18 2
  vertex 9 -18 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 9 -18 11
  vertex 10 -18 11
  vertex 10 -17 11
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 9 -18 11
  vertex 10 -17 11
  vertex 9 -17 11
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -15 -22 1
  vertex -15 -12 1
  vertex -15 -12 0
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -15 -22 1
  vertex -15 -12 0
  vertex -15 -22 0
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 15 -22 0
  vertex 15 -12 0
  vertex 15 -12 1
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 15 -22 0
  vertex 15 -12 1
  vertex 15 -22 1
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 15 -22 0
  vertex 15 -22 1
  vertex -15 -22 1
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 15 -22 0
  vertex -15 -22 1
  vertex -15 -22 0
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -15 -12 0
  vertex -15 -12 1
  vertex 15 -12 1
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -15 -12 0
  vertex 15 -12 1
  vertex 15 -12 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -15 -12 0
  vertex 15 -12 0
  vertex 15 -22 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -15 -12 0
  vertex 15 -22 0
  vertex -15 -22 0
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -15 -22 1
  vertex 15 -22 1
  vertex 15 -12 1
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -15 -22 1
  vertex 15 -12 1
  vertex -15 -12 1
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -13 -20 2
  vertex -13 -12 2
  vertex -13 -12 1
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -13 -20 2
  vertex -13 -12 1
  vertex -13 -20 1
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 13 -20 1
  vertex 13 -12 1
  vertex 13 -12 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 13 -20 1
  vertex 13 -12 2
  vertex 13 -20 2
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 13 -20 1
  vertex 13 -20 2
  vertex -13 -20 2
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 13 -20 1
  vertex -13 -20 2
  vertex -13 -20 1
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -13 -12 1
  vertex -13 -12 2
  vertex 13 -12 2
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -13 -12 1
  vertex 13 -12 2
  vertex 13 -12 1
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -13 -12 1
  vertex 13 -12 1
  vertex 13 -20 1
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -13 -12 1
  vertex 13 -20 1
  vertex -13 -20 1
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -13 -20 2
  vertex 13 -20 2
  vertex 13 -12 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -13 -20 2
  vertex 13 -12 2
  vertex -13 -12 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -10 -15 10
  vertex -10 -12 10
  vertex -10 -12 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex -10 -15 10
  vertex -10 -12 2
  vertex -10 -15 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 10 -15 2
  vertex 10 -12 2
  vertex 10 -12 10
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 10 -15 2
  vertex 10 -12 10
  vertex 10 -15 10
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 10 -15 2
  vertex 10 -15 10
  vertex -10 -15 10
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 10 -15 2
  vertex -10 -15 10
  vertex -10 -15 2
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -10 -12 2
  vertex -10 -12 10
  vertex 10 -12 10
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex -10 -12 2
  vertex 10 -12 10
  vertex 10 -12 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -10 -12 2
  vertex 10 -12 2
  vertex 10 -15 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex -10 -12 2
  vertex 10 -15 2
  vertex -10 -15 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -10 -15 10
  vertex 10 -15 10
  vertex 10 -12 10
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex -10 -15 10
  vertex 10 -12 10
  vertex -10 -12 10
 endloop
endfacet
endsolid Janggong
```

</details>
</div>

<details>
<summary><strong>어린이집은 장준하통일관의 어느 쪽에 있을까요?</strong></summary>

<p>동남쪽입니다. 지도 위 세 점은 학교에서 안내하는 장공관과 장준하통일관, 한신어린이집의 위치입니다.</p>
<div id="locations">

```geojson
{
  "type": "FeatureCollection",
  "features": [
    {"type":"Feature","properties":{"name":"장공관(본관)"},"geometry":{"type":"Point","coordinates":[127.0234698,37.1935378]}},
    {"type":"Feature","properties":{"name":"장준하통일관"},"geometry":{"type":"Point","coordinates":[127.0273697,37.1927387]}},
    {"type":"Feature","properties":{"name":"한신어린이집"},"geometry":{"type":"Point","coordinates":[127.0286518,37.1920582]}}
  ]
}
```

</div>

<p><a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/official-campus-markers.json">학교 안내 좌표 원본 기록</a> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/docs/accuracy.md">모델의 정확도와 한계</a></p>
</details>

<details>
<summary><strong>확대할 때 건물이 깜빡이지 않게 하려면</strong> · Babylon.js</summary>

<p>확대할 때와 축소할 때의 전환 기준을 다르게 잡았습니다. 카메라와 건물 사이가 80m인 테스트에서는 화면 점유율이 11.5%가 되면 상세 모델을 불러오고, 8.5% 미만으로 내려가야 기본 모델로 돌아갑니다.</p>

<table>
<tr><th>비율</th><th>10%</th><th>12%</th><th>9%</th><th>8%</th></tr>
<tr><th>모델</th><td>기본</td><td>상세</td><td>상세</td><td>기본</td></tr>
</table>

<p><a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/scene/model-loader.ts#L78-L89">모델 선택 로직</a> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/tests/model-loader.test.mjs#L173-L181">전환 경계 테스트</a> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/scene/model-loader.ts#L254-L269">모델 수와 용량 제한</a></p>
</details>
<p class="back"><a href="#start">작품 목록</a>　<a href="#sketch">다음 작품 · 2DSketcher</a></p>
</div>

<div id="sketch">
<a name="sketch"></a>
<h2>2DSketcher</h2>
<p>내가 그린 캐릭터가 고개를 기울이고, 정해 둔 말투로 대답합니다. Electron으로 편집기를 만들고 PC에서 돌아가는 Qwen을 연결했습니다.</p>
<p><a href="https://2dsketcher-promotion.vercel.app/"><b>루미의 원화와 메시 비교하기</b></a> · <a href="https://github.com/kenitoa/V-Sketcher">소스 코드</a></p>
<p id="editor"><a href="https://raw.githubusercontent.com/kenitoa/V-Sketcher/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/evidence/phase14/release-motion.png"><img width="100%" src="https://raw.githubusercontent.com/kenitoa/V-Sketcher/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/evidence/phase14/release-motion-compact.png" alt="2DSketcher 편집기에서 예제 캐릭터의 눈과 입 움직임을 조정하는 화면" loading="lazy"></a></p>

<details>
<summary><strong>고개를 기울여도 어깨는 그대로 두기</strong></summary>

<p>그림을 삼각형으로 쪼개고, 아래로 갈수록 회전을 적게 적용했습니다. 머리가 6° 기울 때 가중치가 절반인 정점은 3°만 움직이고 어깨 쪽은 고정됩니다.</p>
<p><a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/packages/motion/index.ts#L81-L110">정점 가중치</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/packages/motion/geometry.ts#L38-L61">회전 계산</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/tests/motion.test.ts#L97-L129">몸통 고정 테스트</a></p>
</details>

<details>
<summary><strong>대화가 길어지면 어떤 내용을 남길까요?</strong></summary>

<p>답변에 쓸 320토큰을 먼저 비워 둡니다. 공간이 모자라면 맥락을 잃은 답변만 남지 않도록 오래된 질문과 답변을 한 쌍씩 덜어냅니다.</p>
<p><a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/apps/desktop/character-chat.ts#L15-L39">대화 길이 계산</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/tests/character-chat.test.ts#L172-L202">요청에 담긴 메시지를 8개에서 6개, 4개로 줄이는 테스트</a></p>
</details>
<p class="back"><a href="#start">작품 목록</a>　<a href="#rhythm">다음 작품 · MuWorld</a></p>
</div>

<div id="rhythm">
<a name="rhythm"></a>
<h2>MuWorld</h2>
<p><kbd>D</kbd> <kbd>F</kbd> <kbd>J</kbd> <kbd>K</kbd> 네 키로 연주하는 Windows 리듬 게임입니다. 화면이 멈춘 사이에 누른 키도 원래 시각으로 판정할 수 있도록 입력을 별도 스레드에서 기록합니다.</p>
<p><a href="https://github.com/kenitoa/MuWorld">MuWorld · WPF</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native/Core/RhythmEngine.cs#L177-L204">C# 판정 엔진</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native/Views/GameSession.cs#L59-L75">WASAPI와 입력 시각 동기화</a></p>
<p id="song"><a href="https://github.com/kenitoa/MuWorld/tree/version-2"><img width="100%" src="https://raw.githubusercontent.com/kenitoa/MuWorld/b5e6999e4d2738fcf4a6eb0f36e703b9e1215d4d/media/image.png" alt="MuWorld 버전 2의 곡 선택 화면" loading="lazy"></a><br><sub>MuWorld 버전 2 · 곡 선택 화면</sub></p>
<p><strong>판정 맞히기</strong>　1초부터 2초까지 누르는 긴 노트입니다. 정확히 1초에 누르고 1.999999초에 뗐습니다. 어떤 판정이 나올까요?</p>

<details>
<summary><kbd>1</kbd> 시작과 유지 모두 PERFECT</summary>

<p>시작은 맞았습니다. 하지만 키를 1마이크로초 일찍 뗐기 때문에 유지 판정은 달라집니다.</p>
</details>

<details>
<summary><kbd>2</kbd> 시작은 PERFECT, 유지는 MISS</summary>

<p><strong>정답입니다.</strong> 시작과 유지를 따로 판정합니다. 종료 시각인 2초까지 눌러야 유지도 PERFECT입니다. 시각은 엔진 테스트에 넣은 값입니다.</p>
</details>

<details>
<summary><strong>늦게 도착한 입력이 판정을 바꾸는 과정</strong></summary>

<p>2.1초까지 아무 입력도 받지 못한 뒤에 누른 기록과 뗀 기록이 차례로 도착합니다. 엔진은 실제 입력 시각순으로 기록을 다시 재생하고 달라진 판정만 돌려줍니다.</p>
<div id="replay">

```mermaid
sequenceDiagram
    participant K as 입력 기록
    participant G as 판정 엔진
    Note over G: 2.1초까지 입력 없음
    G-->>K: 시작 MISS · 유지 MISS
    K->>G: 1.000000초에 누름
    G-->>K: 시작 PERFECT · 유지 PERFECT
    K->>G: 1.999999초에 뗌
    G-->>K: 유지 판정만 MISS로 변경
```

</div>

<p><a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native.Tests/Program.cs#L103-L120">지연 입력과 프레임 정지 테스트</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native.Tests/Program.cs#L295-L308">점수판 조회 시 메모리 할당 검사</a></p>
</details>
<p class="back"><a href="#start">작품 목록</a>　<a href="#automade">다음 작품 · Automade</a></p>
</div>

<div id="automade">
<a name="automade"></a>
<h2>Automade Website Studio</h2>
<p>블록을 조립해 사이트를 만들고 React 소스와 Node.js 서버를 함께 내보냅니다. 미리보기에서 문의 폼을 시험해도 실제 사이트의 SQLite에는 데이터가 남지 않습니다.</p>
<p><a href="https://github.com/kenitoa/automade-web-site">Automade 저장소</a> · <a href="https://github.com/kenitoa/automade-web-site/blob/280fc6f283de81ed62dd5295033b7c8157abbfe0/src/runtime/SiteApp.tsx">공통 렌더러</a> · <a href="https://github.com/kenitoa/automade-web-site/blob/280fc6f283de81ed62dd5295033b7c8157abbfe0/server/deploymentService.ts#L327-L358">중복 배포 방지</a> · <a href="https://github.com/kenitoa/automade-web-site/blob/280fc6f283de81ed62dd5295033b7c8157abbfe0/tests/deployment.test.ts#L148-L170">배포 요청 횟수 검증</a></p>
<p><strong>배포 버튼을 두 번 누르면 어떻게 될까요?</strong></p>
<details>
<summary>같은 요청으로 같은 버전을 다시 배포하기</summary>

<p>처음 저장한 배포 기록을 돌려줍니다. 같은 요청으로 두 번 호출해도 외부 배포 요청은 한 번만 보내는지 테스트합니다.</p>
</details>
<details>
<summary>같은 요청 키로 다른 버전을 배포하기</summary>

<p>서로 다른 작업이 한 기록에 섞이지 않도록 <code>409 Conflict</code>를 반환합니다.</p>
</details>
<details id="pipeline" open>
<summary><strong>배포 요청 처리 과정</strong></summary>

```mermaid
flowchart TD
  A["배포 요청"] --> B{"이미 사용한 요청 키인가?"}
  B -->|아니요| C["새 배포 진행"]
  B -->|예| D{"릴리스와 작업이 같은가?"}
  D -->|예| E["기존 기록 반환"]
  D -->|아니요| F["409 Conflict"]
  classDef ok fill:#c7ec9a,stroke:#387045,color:#15291e
  classDef conflict fill:#ffc5af,stroke:#a74926,color:#43200f
  class C,E ok
  class F conflict
```

</details>
<p class="back"><a href="#start">작품 목록</a>　<a href="#campus">첫 작품 · 3D Campus</a></p>
</div>
</div>

<div id="notes">
<details>
<summary><strong>다른 프로젝트와 개발 기록</strong></summary>

<ul>
<li><a href="https://github.com/kenitoa/CozyNote">CozyNote</a>에서는 메모를 덮어써도 최근 30개 버전 중 하나로 되돌릴 수 있습니다.</li>
<li><a href="https://github.com/kenitoa/AI-Librarian-Agent">AI Librarian Agent</a>는 예제 도서 11권을 검색하고 실행 중 이용자별 취향을 기억합니다.</li>
<li><a href="https://github.com/kenitoa/War-Achive">War-Achive</a>에서는 지도와 연표를 따라 전쟁 기록과 원자료 출처를 찾아볼 수 있습니다.</li>
</ul>
<p><a href="https://kiseno3231.tistory.com/849">React.memo, useMemo, useCallback을 구분하는 법</a><br><a href="https://kiseno3231.tistory.com/852">Vue에서 provide/inject와 Pinia로 상태 관리하기</a></p>

</details>
<p><strong>경력</strong>　IMT Group (구 라인즈그룹) · 2026.07.15 – 2026.10.30</p>
</div>
</div>

<details id="source">
<summary><strong>이 README로 확장 데모 실행하기</strong></summary>

<p>README 원문을 <code>portfolio.html</code>로 저장한 뒤 브라우저에서 여세요. 장공관의 층을 분리하고, 루미의 기울기를 바꾸고, 노트 판정과 배포 요청을 시험해 볼 수 있습니다. 표지와 프로젝트 화면은 제 공개 저장소에서 불러옵니다.</p>

```html
<style>
  :root {
    --paper:#fbfaf5; --ink:#182e29; --muted:#51635d; --line:#cfdbd3;
    --link:#096353; --accent:#a8411f; --sky:#e4eee6; --panel:#f1f4ef;
    --dark:#162721; --lime:#c9ef94; --paper-shadow:#dce3d7; --gap:clamp(18px,3vw,42px); --fast:180ms ease-out; --radius:6px;
    --mono:ui-monospace,Consolas,monospace;
    color-scheme:light;
  }
  * { box-sizing:border-box }
  body { margin:0; background:#eef0e8; color:var(--ink);
    font:16px/1.85 system-ui,"Malgun Gothic",sans-serif; word-break:keep-all; overflow-wrap:anywhere }
  #portfolio { width:min(1370px,100%); margin:auto; padding:var(--gap); display:grid; grid-template-rows:auto 1fr;
    grid-template-columns:minmax(340px, .78fr) minmax(0,1.22fr); gap:var(--gap); align-items:start }
  #start { background:var(--dark); color:var(--paper); border-radius:14px; overflow:hidden; padding:0 1.45em 1.6em }
  #cover { display:block; margin:0 -1.45em 1.5em; border-bottom:1px solid #40564d }
  #start a { color:var(--lime) }
  #start a:hover { color:white }
  #start a:focus-visible { outline-color:var(--lime) }
  #cover:focus-visible { outline-offset:-4px }
  img { display:block; max-width:100%; height:auto; border-radius:var(--radius) }
  #start h1 { font-size:2rem }
  #start sub { color:var(--lime); font-size:.6em }
  #start p { margin-top:.55em; font-size:.95rem; line-height:1.6 }
  #start #contact { color:#95a798 }
  #start #contact a { padding:.5em 0 }
  #start #picker { padding-top:1em; border-top:1px solid #40564d; color:var(--paper) }
  #covers { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:9px; padding:6px 0 }
  #covers a { position:relative; display:block; text-decoration:none; border-radius:var(--radius); overflow:hidden }
  #covers img { width:100%; object-fit:cover; aspect-ratio:1.25; transition:transform var(--fast) }
  #covers a:hover img { transform:scale(1.06) }
  #covers a[aria-current] { outline:3px solid var(--lime); outline-offset:1px }
  #start #menu { display:grid; gap:8px; margin-left:.55em; padding-left:1.35em; font-size:.9rem }
  #menu a { --branch:#8ca499; --tag:#c6edaa; display:flex; position:relative; align-items:center;
    padding:0 0 0 .8em; min-height:44px; border:1px solid #60786d; border-radius:var(--radius);
    text-decoration:none; text-align:left; transition:background var(--fast) }
  #menu a[href="#sketch"] { --tag:#e7ceff }
  #menu a[href="#rhythm"] { --tag:#bddafe }
  #menu a[href="#automade"] { --tag:#ffceab }
  #menu a::before { position:absolute; content:""; top:calc(-50% - 10px); bottom:50%;
    left:calc(-1.35em - 1px); width:1.35em; border:solid var(--branch); border-width:0 0 1px 1px }
  #menu a:first-child::before { top:-10px }
  #menu span { flex:1; color:var(--paper); padding-right:.5em }
  #menu b { position:relative; background:var(--tag); color:var(--dark); min-width:8em; font-size:.92em;
    margin:.34em .34em .34em 1.4em; border-radius:4px; text-align:center; padding:.3em .55em }
  #menu b::before { content:""; position:absolute; top:50%; right:100%; width:1.25em; border-top:1px solid var(--branch) }
  #start #menu a:hover { background:#2b473c }
  #start #menu [aria-current] { background:#304939; border-color:var(--tag); box-shadow:inset 4px 0 var(--tag) }
  #projects { min-width:0; background:var(--paper); border-radius:14px; padding:var(--gap); box-shadow:0 3px 0 var(--paper-shadow) }
  #projects > div { scroll-margin-top:var(--gap) }
  #projects > div > p:nth-of-type(2) { display:flex; flex-wrap:wrap; align-items:center; gap:.45em; margin-top:.85em }
  #projects > div > p:nth-of-type(2) a:first-child {
    font-weight:650; color:white; background:var(--link); padding:.4em .85em; border-radius:var(--radius); text-decoration:none }
  #projects > div > p:nth-of-type(2) a:first-child:hover { background:var(--ink) }
  #sketch { --link:#693681; --panel:#f3edf7; --line:#d9c9e4 }
  #rhythm { --link:#304d91; --panel:#e9effa; --line:#c7d6f1 }
  #automade { --link:#974623; --panel:#faefe5; --line:#ecd7c5 }
  #notes { grid-column:1; grid-row:2; font-size:.93rem; margin-top:calc(-.5 * var(--gap)); align-self:start }
  #projects { grid-row:1/3; grid-column:2 }
  #views { display:flex; gap:10px }
  #views img { width:100% }
  #song sub { font-size:.92em }
  .back { display:flex; flex-wrap:wrap; justify-content:space-between; border-top:1px solid var(--line); padding-top:1em }
  .back a { min-height:40px }
  table { margin:1em 0; font-size:.86rem; border-collapse:collapse; width:100% }
  th,td { padding:.45em .12em; border-bottom:1px solid var(--line); text-align:center }
  h1,h2,p,ul { margin:0 }
  h1,h2 { letter-spacing:-.055em; line-height:1.22; text-wrap:balance }
  h1 { font-size:clamp(2.4rem,5vw,4rem) }
  sub { font:500 .36em var(--mono); color:var(--link); letter-spacing:-.04em; vertical-align:baseline }
  h2 { font-size:clamp(1.55rem,3vw,2.15rem) }
  p,ul { max-width:46em; margin-top:1em }
  ul { padding-left:1.15em }
  li + li { margin-top:.7em }
  a { color:var(--link); text-underline-offset:.28em; text-decoration-thickness:1px }
  p > a { display:inline-block }
  a:hover,summary:hover { color:var(--accent) }
  a:focus-visible,summary:focus-visible,button:focus-visible,input:focus-visible,canvas:focus-visible {
    outline:3px solid var(--accent); outline-offset:3px }
  p:has(a) { font-size:.92rem; color:var(--muted); line-height:2 }
  code,kbd { font:600 .92em var(--mono) }
  kbd { padding:.15em .4em; border:1px solid var(--line); border-bottom-width:3px; border-radius:var(--radius) }
  details { margin-top:1.1em; background:var(--panel); padding:0 1em; border-radius:var(--radius) }
  details + details { margin-top:.5em }
  details[open] { padding-bottom:1em }
  summary { cursor:pointer; padding:.74em 0; font-size:.95rem }
  summary::marker { color:var(--link) }
  details p:first-of-type { margin-top:.25em }
  #source { display:none }
  #model { margin-top:1.5em; border:1px solid var(--line); border-radius:var(--radius) }
  #scene { position:relative; background-color:var(--sky);
    background-image:linear-gradient(#3769470a 1px,transparent 1px),linear-gradient(90deg,#3769470a 1px,transparent 1px);
    background-size:24px 24px; border-radius:var(--radius) var(--radius) 0 0; overflow:hidden }
  #scene::before { position:absolute; content:""; inset:0; pointer-events:none;
    background:radial-gradient(ellipse at 50% 58%,#47594536,transparent 54%) }
  #scene small { position:absolute; left:16px; top:12px; color:#38594d; font:600 12px var(--mono); letter-spacing:.04em }
  #scene canvas { display:block; position:relative; width:100%; height:auto; aspect-ratio:1.72; touch-action:pan-y; cursor:grab }
  #scene canvas:active { cursor:grabbing }
  #scene canvas:focus-visible { outline-offset:-4px }
  #hint { margin:0; text-align:center; padding:0 .5em .7em; color:#40584e; font-size:.82rem }
  .tools { display:flex; flex-wrap:wrap; align-items:center; gap:.55em; padding:.8em; font-size:.88rem }
  button { min-height:44px; min-width:44px; padding:.5em .9em; font:inherit; font-weight:600; cursor:pointer;
    border-radius:var(--radius); background:var(--paper); color:var(--ink); border:1px solid #93aaa1;
    transition:background-color var(--fast),color var(--fast) }
  button:hover { border-color:var(--link); color:var(--link) }
  button[aria-pressed="true"] { background:var(--link); color:white; border-color:var(--link) }
  label { display:flex; gap:.7em; align-items:center; flex:1; white-space:nowrap; min-width:150px }
  input[type="range"] { accent-color:var(--link); margin:0; flex:1; min-width:60px; width:6em; height:44px; cursor:pointer }
  #plot { position:relative; height:200px; margin:1em 0; background-color:var(--sky);
    background-image:linear-gradient(#37694712 1px,transparent 1px),linear-gradient(90deg,#37694712 1px,transparent 1px); border-radius:var(--radius) }
  #plot button { position:absolute; transform:translate(-50%,-50%); min-width:0; padding:.45em; font-size:.82rem; white-space:nowrap; width:max-content }
  #plot button::before { content:""; position:absolute; left:50%; top:-10px; width:8px; height:8px;
    background:var(--accent); transform:translateX(-50%); border-radius:50% }
  #plot button:nth-child(2) { transform:translate(-50%,calc(-150% - 12px)) }
  #plot button:nth-child(2)::before { top:calc(100% + 4px) }
  #scale { position:absolute; bottom:12px; left:10px; border-bottom:2px solid; font:12px/1.8 var(--mono); white-space:nowrap }
  output { display:block; font-variant-numeric:tabular-nums; font-weight:600; line-height:1.6 }
  #replay { margin-top:1em; padding:1em; background:var(--paper); border-radius:var(--radius) }
  #weights { margin:1.3em 0 .4em; padding:1em; background:var(--panel); border-radius:var(--radius) }
  #weights canvas { display:block; width:100%; aspect-ratio:2.4; touch-action:pan-y; cursor:ew-resize }
  #weights div { display:flex; text-align:center; font-weight:600; font-size:.9rem }
  #weights span { flex:1 }
  #weights label { margin:1em 0 0; font-size:.92rem }
  #weights output { min-width:3em; text-align:right }
  #replay .tools { padding:0 0 .3em }
  #replay label { font-size:.92rem }
  #weights button { width:100% }
  #replay { background:#162140; color:white; margin:1.2em 0; padding:1em }
  #replay .tools { gap:.45em }
  #replay button { flex:1 }
  #replay button[aria-pressed=true] { background:#b9d0ff; color:#111e3f }
  #replay input { accent-color:#b9d0ff }
  #replay output { font-family:var(--mono); font-size:clamp(.9rem,1.4vw,1.12rem); color:#cae7ff; margin-top:.45em }
  #lane { position:relative; margin:1em 0; padding:.6em 0 1.15em; background:#0b132b; border-radius:var(--radius); overflow:hidden }
  #lane::before { content:""; display:block; height:14px; width:50%; margin:auto; border-radius:10px; background:linear-gradient(90deg,#e6b0fb,#8de5ff) }
  #lane::after { content:""; position:absolute; top:0; bottom:0; left:75%; border-left:2px dashed white }
  #lane span { position:absolute; top:0; bottom:0; width:4px; background:#ff9a65; transform:translateX(-2px) }
  #request { margin:1.2em 0; padding:1em; background:var(--panel); border-radius:var(--radius) }
  #route { display:grid; gap:.5em; margin:.5em 0 1em; padding:0; list-style:none }
  #route li { margin:0; border-left:4px solid var(--line); padding:.35em .7em; background:var(--paper) }
  #route [aria-current] { border-color:var(--link); font-weight:bold }
  #route [aria-current]::before { content:"현재 결과  /  "; color:var(--link) }
  #request .tools { padding:0 0 1em }
  #request output { padding:.9em; background:#3c271f; color:#ffe0b5; border-radius:var(--radius); font-size:.95rem }
  @media(max-width:900px) {
    #portfolio { display:block; max-width:760px }
    #projects { margin:var(--gap) 0 }
    #notes { margin:0 }
    #start #menu { justify-content:stretch }
  }
  @media(max-width:600px) {
    #portfolio { padding:10px }
    #projects { padding:16px }
    #start { padding:0 16px 16px }
    #cover { margin:0 -16px 1em }
    #start #menu { font-size:.81rem }
    #start #contact { font-size:.85rem }
    .tools label { flex-basis:100% }
    #scene canvas { aspect-ratio:1.28 }
    .tools button { flex:auto }
    #plot button { font-size:.75rem }
    p:has(a) a { display:inline-block; margin:.25em 0 }
    #replay button { min-width:65px; padding:.3em }
  }
  @media(prefers-reduced-motion:no-preference) {
    #projects > div:not([hidden]) { animation:appear 180ms ease-out }
    @keyframes appear { from { transform:translateY(5px); opacity:.55 } }
  }
  @media(prefers-reduced-motion:reduce) { button,#covers img { transition:none } #covers a:hover img { transform:none } }
</style>
<div id="studio">
  <div id="scene">
    <small>JANGGONG HALL</small>
    <canvas tabindex="0" aria-label="장공관 축소 모형" aria-describedby="hint"></canvas>
    <p id="hint">좌우로 드래그하거나 방향키로 시점을 바꿔 보세요.</p>
  </div>
  <div class="tools">
    <label>층 분리 <input id="split" type="range" min="0" max="100" value="0"></label>
    <button id="turn" type="button">90° 회전</button>
    <button id="wire" type="button" aria-pressed="false">삼각망</button>
    <button id="reset" type="button">초기화</button>
  </div>
</div>
<div id="judge">
  <div class="tools" role="group" aria-label="입력 수신 단계">
    <button type="button">입력 없음</button>
    <button type="button">누름 도착</button>
    <button type="button">뗌 도착</button>
  </div>
  <div id="lane" aria-hidden="true"><span></span></div>
  <small>점선은 종료 시각인 2초입니다. ‘뗌 도착’을 눌러 시각을 바꿔 보세요.</small>
  <label>뗀 시각 <input type="range" min="1999990" max="2000010" value="1999999" aria-label="뗀 시각, 마이크로초"></label>
  <output></output>
</div>
<div id="request">
  <div class="tools">
    <button type="button">버전 1 배포</button>
    <button type="button">버전 2 배포</button>
    <button type="button">초기화</button>
  </div>
  <output>같은 요청 키로 두 번 눌러 보세요. 실제 배포는 일어나지 않습니다.</output>
</div>
<div id="weights">
  <canvas role="img" aria-label="왼쪽 격자는 통째로 회전하고 오른쪽 격자는 아래 두 줄이 고정됩니다."></canvas>
  <div><span>전체 회전</span><span>아래쪽 고정</span></div>
  <label>기울기 <input type="range" min="-6" max="6" value="6" step="0.5"><output></output></label>
  <button type="button" aria-pressed="false">삼각망 표시</button>
</div>
<script>
'use strict';
const byId = id => document.getElementById(id);
function block(id) {
  const source = byId(id).textContent;
  return source.slice(source.indexOf('\n',source.indexOf('```')) + 1,source.lastIndexOf('```')).trim();
}
document.title = '김동민 · kenitoa';
byId('portfolio').setAttribute('role', 'main');

// The GitHub GeoJSON also supplies the local east/north plot.
function mountMap() {
  const points = JSON.parse(block('locations')).features;
  const [lon, lat] = points[0].geometry.coordinates;
  const meters = Math.PI * 6371000 / 180;
  const positions = points.map(({geometry:{coordinates:[x,y]}}) =>
    [(x-lon)*meters*Math.cos(lat*Math.PI/180), (lat-y)*meters]);
  const plot = document.createElement('div');
  plot.id = 'plot';
  const info = document.createElement('output');
  byId('locations').replaceChildren(plot, info);
  function focusPoint(i) {
    for (let j = 0; j < points.length; ++j) plot.children[j].setAttribute('aria-pressed', i === j);
    info.textContent = i === 0 ? '장공관에서 다른 지점까지의 직선거리를 확인해 보세요.' :
      points[i].properties.name + ' · 장공관에서 직선으로 약 ' + Math.round(Math.hypot(...positions[i])) + 'm';
  }
  for (const [i, point] of points.entries()) {
    const button = document.createElement('button');
    button.textContent = point.properties.name;
    button.onclick = () => focusPoint(i);
    plot.append(button);
  }
  const end = positions.at(-1);
  const ruler = document.createElement('span');
  ruler.id = 'scale';
  ruler.textContent = '100 m';
  plot.append(ruler);
  new ResizeObserver(() => {
    const scale = (plot.clientWidth - 110) / end[0];
    if (scale <= 0) return;
    plot.style.height = Math.max(210, end[1] * scale + 132) + 'px';
    plot.style.backgroundSize = ruler.style.width = 100 * scale + 'px';
    positions.forEach(([x,y], i) => {
      const style = plot.children[i].style;
      style.left = 55 + x * scale + 'px';
      style.top = 74 + y * scale + 'px';
    });
  }).observe(plot);
  focusPoint(0);
}

function mountReplay() {
  const panel = byId('judge');
  const demo = byId('replay');
  byId('rhythm').querySelector('details').before(demo);
  demo.replaceChildren(panel);
  const cursor = byId('lane').querySelector('span');
  const keys = panel.querySelectorAll('button');
  const release = panel.querySelector('input');
  let step = 0;
  function update() {
    keys.forEach((button, i) => button.setAttribute('aria-pressed', i === step));
    release.disabled = step !== 2;
    cursor.hidden = release.disabled;
    // The band magnifies the final 30 microseconds around the hold deadline.
    cursor.style.left = (75 + (release.valueAsNumber - 2000000) * 2) + '%';
    const us = release.valueAsNumber;
    const time = (us / 1000000).toFixed(6) + '초';
    release.setAttribute('aria-valuetext', time);
    const start = step ? 'PERFECT' : 'MISS';
    const held = step === 1 || (step === 2 && us >= 2000000);
    panel.querySelector('output').textContent = (step === 2 ? time + ' · ' : '') +
      '시작 ' + start + ' · 유지 ' + (held ? 'PERFECT' : 'MISS');
  }
  keys.forEach((button,i) => button.onclick = () => { step = i; update(); });
  release.oninput = update;
  update();
}

// Each solid part has six faces, two triangles per face, with Z pointing up.
// Order: base, storeys, bands, roof, plant room, wings, caps, canopy, posts, steps, lobby.
function readSTL(text) {
  const count = text.match(/facet normal/g).length;
  const vertices = new Float32Array(count * 3 * 6);
  let index = 0;
  let nx, ny, nz;
  for (const [, kind, x,y,z] of text.matchAll(/(normal|vertex) (-?\d+) (-?\d+) (-?\d+)/g)) {
    if (kind === 'normal') { nx = +x; ny = +y; nz = +z; continue; }
    vertices[index++] = +x; vertices[index++] = +y; vertices[index++] = +z;
    vertices[index++] = nx; vertices[index++] = ny; vertices[index++] = nz;
  }
  if (count !== 18 * 12 || index !== vertices.length) throw Error('장공관 모델의 면 구성을 확인해 주세요.');
  return vertices;
}

const vertexSource = `#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
uniform vec4 orbit;
uniform vec2 extent;
uniform float spread;
uniform bool lightPass;
out vec3 pos, n, bary, lightUV;
flat out int part;
void main(){
  part = gl_VertexID / 36;
  vec3 d = vec3(0.);
  if (part == 2 || part == 4) d.z = 9.;
  if (part == 3 || part == 5) d.z = 18.;
  if (part == 6 || part == 7) d.z = 28.;
  if (part >= 8 && part <= 11) {
    d.x = part % 2 == 0 ? -10. : 10.;
    if (part >= 10) d.z = 12.;
  }
  if (part >= 12) d.y = -8.;
  vec3 world = point + d * spread;
  pos = point;
  n = normal;
  bary = vec3(0.);
  bary[gl_VertexID % 3] = 1.;

  // Orthographic light camera, looking from the upper left of the facade.
  vec3 sun = normalize(vec3(-.68,-.83,1.45));
  vec3 right = normalize(cross(vec3(0.,0.,1.),sun));
  vec3 p = world - vec3(0.,0.,20.);
  vec3 light = vec3(dot(p,right), dot(p,cross(sun,right)), -dot(p,sun)) / 86.;
  lightUV = light * .5 + .5;

  vec2 xy = mat2(orbit.x,orbit.y,-orbit.y,orbit.x) * world.xy;
  float z = world.z - (14. + 15. * spread);
  vec3 view = vec3(xy.x, xy.y*orbit.z + z*orbit.w, xy.y*orbit.w - z*orbit.z);
  gl_Position = vec4(lightPass ? light : view / vec3(extent,130.), 1.);
}`;

const fragmentSource = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 pos, n, bary, lightUV;
flat in int part;
uniform sampler2DShadow depthMap;
uniform bool wire;
out vec4 pixel;

float visibility(){
  float lit = 0.;
  vec2 texel = 1. / vec2(textureSize(depthMap, 0));
  for(int i = -1; i <= 1; i++) for(int j = -1; j <= 1; j++)
    lit += texture(depthMap, vec3(lightUV.xy + vec2(i,j)*texel, lightUV.z - .0025));
  return lit / 9.;
}
vec3 surface(){
  vec3 stone = vec3(.98,.925,.81);
  vec3 bronze = vec3(.86,.39,.17);
  vec3 roof = vec3(.28,.43,.43);
  vec3 glass = mix(vec3(.12,.24,.29),vec3(.35,.58,.65),fract(pos.z*.1));
  if(part == 0){
    vec2 seam = smoothstep(vec2(.45),vec2(.5),abs(fract(pos.xy/6.)-.5));
    float grout = max(seam.x,seam.y);
    return vec3(.80,.81,.73) - grout*.06;
  }
  if(part == 6 || part == 10 || part == 11) return roof;
  if(part == 12 || part == 13 || part == 14) return bronze;
  if(part == 17) return fract((pos.x+10.)/4.) < .09 ? bronze : glass;
  if(part == 8 || part == 9 || (part >= 1 && part <= 3)){
    if(abs(n.z) > .5) return stone*.93;
    float col = abs(n.y) > .5 ? pos.x : pos.y;
    float row = mod(pos.z,10.);
    if(row > 2.2 && row < 8. && (part < 8 || pos.z < 21.) && abs(col) < 59.) {
      float panel = abs(fract(col/6.5)-.5);
      if(panel < .345) return panel < .025 || row > 7.4 ? roof : glass;
    }
    if(part == 8 || part == 9) return vec3(.85,.72,.57);
  }
  return stone;
}
void main(){
  float direct = max(0.,dot(n,normalize(vec3(-.68,-.83,1.45))));
  vec3 color = surface() * (.67 + .085*n.z - .07*n.x + .37*direct*visibility());
  if(wire){
    vec3 edges = smoothstep(vec3(0.),fwidth(bary)*1.1,bary);
    float interior = min(edges.x,min(edges.y,edges.z));
    color = mix(vec3(.025,.24,.21),mix(color,vec3(.80,.91,.86),.72),interior);
  }
  pixel = vec4(color,1.);
}`;

function renderer(gl, vertices) {
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    return shader;
  }
  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  function program(source) {
    const fragment = compile(gl.FRAGMENT_SHADER, source);
    const id = gl.createProgram();
    gl.attachShader(id,vertex);
    gl.attachShader(id,fragment);
    gl.linkProgram(id);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(id,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(id));
    const uniform = name => gl.getUniformLocation(id,name);
    return {id, spread:uniform('spread'), lightPass:uniform('lightPass'),
      orbit:uniform('orbit'), extent:uniform('extent'), wire:uniform('wire')};
  }
  const shadow = program('#version 300 es\nvoid main(){}');
  const main = program(fragmentSource);
  gl.deleteShader(vertex);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  for (let i = 0; i < 2; i++) {
    gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);
    gl.enableVertexAttribArray(i);
  }
  const size = 512;
  const map = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,map);
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,size,size);
  const param = (key,value) => gl.texParameteri(gl.TEXTURE_2D,key,value);
  param(gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  param(gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  param(gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
  param(gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,map,0);
  gl.drawBuffers([gl.NONE]);
  gl.readBuffer(gl.NONE);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('Depth buffer');
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  let lastSplit = -1;
  return (angle, tilt, split, wire) => {
    // Orbiting the camera leaves the light-space depth map intact.
    if (split !== lastSplit) {
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
      gl.viewport(0,0,size,size);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(shadow.id);
      gl.uniform1i(shadow.lightPass,1);
      gl.uniform1f(shadow.spread,split);
      gl.drawArrays(gl.TRIANGLES,0,vertices.length/6);
      lastSplit = split;
    }
    const {width,height} = gl.canvas;
    const c = Math.cos(angle), s = Math.sin(angle), h = Math.sin(tilt), v = Math.cos(tilt);
    const side = 68 + 3*split, front = 26 + 4*split;
    const half = Math.max(78, (Math.abs(s)*side + Math.abs(c)*front)*h*width/height +
      ((20+16*split)*v+5)*width/height);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,width,height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(main.id);
    gl.uniform1f(main.spread,split);
    gl.uniform4f(main.orbit,c,s,h,v);
    gl.uniform2f(main.extent,half,half*height/width);
    gl.uniform1i(main.wire,wire);
    gl.drawArrays(gl.TRIANGLES,0,vertices.length/6);
  };
}

function mountViewer() {
  const vertices = readSTL(block('model'));
  const studio = byId('studio');
  byId('model').replaceChildren(studio);
  byId('views').before(byId('model'));
  const canvas = studio.querySelector('canvas');
  const split = byId('split'), wire = byId('wire');
  const gl = canvas.getContext('webgl2', {alpha:true, antialias:true});
  if (!gl) throw Error('WebGL 2');
  let draw = renderer(gl,vertices);
  const initial = -.48;
  let angle = initial, target = initial, tilt = .43, frame = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let lastTime = 0;
  function render(now) {
    frame = 0;
    const dt = lastTime ? Math.min(64, now-lastTime) : 16;
    lastTime = now;
    const delta = target-angle;
    angle = reduced.matches || Math.abs(delta)<.002 ? target : target - delta*Math.exp(-dt/55);
    draw(angle,tilt,split.valueAsNumber/100,wire.getAttribute('aria-pressed')==='true');
    if (angle !== target) invalidate();
  }
  function invalidate() {
    if (!frame && !gl.isContextLost()) frame = requestAnimationFrame(render);
  }
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio,2);
    const w = Math.round(canvas.clientWidth*ratio), h = Math.round(canvas.clientHeight*ratio);
    if (w && h && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w; canvas.height = h;
      invalidate();
    }
  }).observe(canvas);
  function turn(delta) { target += delta; invalidate(); }
  byId('turn').onclick = () => turn(Math.PI/2);
  split.oninput = invalidate;
  wire.onclick = () => {
    wire.setAttribute('aria-pressed', wire.getAttribute('aria-pressed') !== 'true');
    invalidate();
  };
  byId('reset').onclick = () => {
    target = angle = initial; tilt = .43; split.value = 0;
    wire.setAttribute('aria-pressed',false);
    invalidate();
  };
  let origin = 0;
  canvas.onpointerdown = e => {
    if (e.button !== 0 || !e.isPrimary) return;
    origin = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = e => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    target = angle += (e.clientX-origin)*Math.PI*2 / canvas.clientWidth;
    origin = e.clientX;
    invalidate();
  };
  canvas.onkeydown = e => {
    if (e.key === 'ArrowLeft') turn(-Math.PI/12);
    else if (e.key === 'ArrowRight') turn(Math.PI/12);
    else if (e.key === 'ArrowUp') tilt = Math.min(1.45,tilt+.1);
    else if (e.key === 'ArrowDown') tilt = Math.max(.06,tilt-.1);
    else return;
    e.preventDefault();
    invalidate();
  };
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    cancelAnimationFrame(frame); frame = 0;
    byId('hint').textContent = '그래픽 연결을 복원하는 중입니다.';
  });
  canvas.addEventListener('webglcontextrestored', () => {
    draw = renderer(gl,vertices);
    byId('hint').textContent = '좌우로 드래그하거나 방향키로 시점을 바꿔 보세요.';
    invalidate();
  });
  invalidate();
}

// Compare a rigid rotation with the editor's 5-column, 6-row weighted grid.
function mountWeights() {
  const demo = byId('weights');
  const canvas = demo.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  byId('editor').before(demo);
  const image = byId('lumi');
  const mesh = demo.querySelector('button');
  const slider = demo.querySelector('input');
  const output = demo.querySelector('output');
  const rows = [0,.25,.5,.65,.8,1];
  const points = new Float32Array(rows.length*5*2);
  const colors = getComputedStyle(document.documentElement);
  const accent = colors.getPropertyValue('--accent'), link = colors.getPropertyValue('--link');
  function line(a,b) {
    ctx.moveTo(points[a],points[a+1]);
    ctx.lineTo(points[b],points[b+1]);
  }
  // Each half of a cell has its own affine map from source UVs to the moved vertices.
  function triangle(a,b,c,u,v,du,dv) {
    const x = points[a], y = points[a+1];
    const xx = (points[b]-x)/du, xy = (points[b+1]-y)/du;
    const yx = (points[c]-x)/dv, yy = (points[c+1]-y)/dv;
    ctx.save();
    ctx.transform(xx,xy,yx,yy,x-u*xx-v*yx,y-u*xy-v*yy);
    ctx.beginPath();
    // A slight overlap keeps anti-aliased edges from leaving gaps.
    ctx.moveTo(u-du*.02,v-dv*.02);
    ctx.lineTo(u+du*1.045,v-dv*.02);
    ctx.lineTo(u-du*.02,v+dv*1.045);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(image,0,0,1,1);
    ctx.restore();
  }
  function grid(center,weighted) {
    for (const [i,y] of rows.entries()) {
      const weight = weighted ? Math.max(0,Math.min(1,(.8-y)/.3)) : 1;
      const a = slider.valueAsNumber * Math.PI / 180 * weight;
      const c = Math.cos(a), s = Math.sin(a);
      for (let j=0; j<5; j++) {
        const k = i*10 + j*2, x = (j-2)*.24;
        points[k] = center + x*c - (y-.43)*s;
        points[k+1] = .55 + x*s + (y-.43)*c;
      }
    }
    const ready = image.complete && image.naturalWidth > 0;
    if (ready) {
      for (let i=0;i<rows.length-1;i++) {
        const dy = rows[i+1]-rows[i];
        for (let j=0;j<4;j++) {
          const a = i*10+j*2;
          triangle(a,a+2,a+10,j/4,rows[i],.25,dy);
          triangle(a+12,a+10,a+2,(j+1)/4,rows[i+1],-.25,-dy);
        }
      }
      if (mesh.getAttribute('aria-pressed') !== 'true') return;
    }
    ctx.strokeStyle = ready ? '#fcfbf4' : '#8ca89e';
    ctx.lineWidth = .006;
    ctx.beginPath();
    for (let k=0; k<points.length; k+=2) {
      if (k%10<8) line(k,k+2);
      if (k<50) line(k,k+10);
      if (k<50 && k%10<8) line(k+2,k+10);
    }
    ctx.stroke();
    for (let k=0; k<points.length; k+=2) {
      ctx.fillStyle = weighted && k>=40 ? accent : link;
      ctx.beginPath();
      ctx.arc(points[k],points[k+1],.017,0,Math.PI*2);
      ctx.fill();
    }
  }
  function paint() {
    ctx.setTransform(canvas.width/3,0,0,canvas.height/1.25,0,0);
    ctx.clearRect(0,0,3,1.25);
    grid(.75,false);
    grid(2.25,true);
    output.value = slider.value + '°';
  }
  image.addEventListener('load',paint,{once:true});
  if (image.complete && !image.naturalWidth) mesh.hidden = true;
  image.addEventListener('error',() => { mesh.hidden = true; paint(); },{once:true});
  slider.oninput = paint;
  mesh.onclick = () => {
    mesh.setAttribute('aria-pressed', mesh.getAttribute('aria-pressed') !== 'true');
    paint();
  };
  function lean(event) {
    const rect = canvas.getBoundingClientRect();
    slider.value = ((event.clientX-rect.left)/rect.width-.5)*12;
    paint();
  }
  canvas.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    lean(event);
  };
  canvas.onpointermove = event => { if (canvas.hasPointerCapture(event.pointerId)) lean(event); };
  new ResizeObserver(() => {
    const width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio,2));
    if (width && width !== canvas.width) {
      canvas.width = width;
      canvas.height = Math.round(width/2.4);
    }
    paint();
  }).observe(canvas);
}

function mountRequests() {
  const panel = byId('request');
  byId('automade').querySelector('details').before(panel);
  const output = panel.querySelector('output');
  const start = output.value;
  const flow = byId('pipeline');
  const route = document.createElement('ol');
  route.id = 'route';
  for (const label of ['처음 쓴 키 · 새 배포 기록','같은 키와 같은 버전 · 기존 기록 반환','같은 키에 다른 버전 · 409 Conflict']) {
    const item = document.createElement('li');
    item.textContent = label;
    route.append(item);
  }
  flow.replaceChildren(flow.querySelector('summary'),route);
  let published = 0;
  const buttons = panel.querySelectorAll('button');
  buttons.forEach((button,i) => button.onclick = () => {
    const outcome = i === 2 ? -1 : !published ? 0 : published === i+1 ? 1 : 2;
    [...route.children].forEach((item,k) => {
      if (k === outcome) item.setAttribute('aria-current','step');
      else item.removeAttribute('aria-current');
    });
    if (i === 2) {
      published = 0;
      output.value = start;
    } else if (!published) {
      published = i + 1;
      output.value = '버전 ' + published + '의 배포를 기록했습니다. 모의 요청 1회';
    } else {
      output.value = (published === i + 1 ? '기존 배포 기록을 반환했습니다.' :
        '409 Conflict · 같은 키에 다른 버전을 지정했습니다.') + ' 모의 요청 1회';
    }
  });
}

// Both the image strip and the text links remain ordinary fragment links on GitHub.
function mountGallery() {
  const menu = byId('menu');
  const panels = Array.from(byId('projects').children);
  const links = document.querySelectorAll('#menu a, #covers a');
  for (const node of [...menu.childNodes]) if (node.nodeType === Node.TEXT_NODE) node.remove();
  // Present the same four branches as keyboard-accessible controls in the browser.
  byId('paths').remove();
  byId('picker').querySelector('strong').textContent = '어떤 작업을 살펴볼까요?';
  for (const link of menu.querySelectorAll('a')) {
    const action = document.createElement('span');
    action.textContent = link.dataset.action;
    link.prepend(action);
  }
  menu.setAttribute('role','navigation');
  menu.setAttribute('aria-label','작품 선택');
  function select(hash,initial=false) {
    const home = hash === '#start' || !hash;
    let active = panels.find(p => '#'+p.id === hash);
    if (!active) active = home && !initial ? panels.find(p => !p.hidden) : panels[0];
    panels.forEach(panel => panel.hidden = panel !== active);
    links.forEach(link => {
      if (link.hash === '#'+active.id) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    if (home) {
      if (!initial) { byId('cover').focus({preventScroll:true}); scrollTo(0,0); }
    } else {
      active.tabIndex = -1;
      active.focus({preventScroll:true});
      if (matchMedia('(max-width:900px)').matches) active.scrollIntoView({block:'start'});
      else scrollTo(0,0);
    }
  }
  addEventListener('hashchange', () => select(location.hash));
  select(location.hash,true);
}

mountMap();
mountReplay();
mountWeights();
mountRequests();
try { mountViewer(); }
catch (error) {
  byId('model').textContent = '3D 보기는 WebGL 2가 필요합니다. 아래 프로젝트 화면이나 캠퍼스 탐색 링크를 이용해 주세요.';
}
mountGallery();
</script>
```

</details>
</html>
