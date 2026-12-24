<!DOCTYPE html>
<html lang="ko">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<div id="portfolio">
<div id="start">
<a name="start"></a>
<p id="edition" align="center"><samp>WEB &amp; WINDOWS DEVELOPER</samp></p>
<h1 align="center"><span>GRAPHICS</span> <span>×</span> <span>GAMES</span></h1>
<p id="lead" align="center"><strong>캐릭터 편집기와 게임 판정 엔진을 만듭니다.</strong></p>
<p id="featured" align="center"><a href="https://2dsketcher-promotion.vercel.app/">캐릭터 데모</a>　<a href="https://hanshin-campus.vercel.app/">3D 캠퍼스</a>　<a href="https://kiseno3231.tistory.com/">기술 블로그</a></p>
</div>

<div id="paths" align="center">

```mermaid
---
config:
  flowchart:
    nodeSpacing: 18
    rankSpacing: 44
    padding: 9
  themeVariables:
    fontSize: 18px
---
flowchart LR
  accTitle: 대표 프로젝트 4종의 입력과 결과
  accDescr: 원화로 대화형 캐릭터를 만들고, 건물 좌표로 3D 지도를 그립니다. 키 입력 시각으로 노트를 판정하고, 블록을 조립해 웹사이트를 생성합니다.
  subgraph stage[" "]
    direction LR
    a1("그림 한 장") s1@--> b1["2DSketcher<br/>리깅 · 로컬 AI"] t1@--> c1("대화형 캐릭터")
    a2("건물 좌표") s2@--> b2["3D Campus<br/>3D 렌더링"] t2@--> c2("캠퍼스 지도")
    a3("키 입력") s3@--> b3["MuWorld<br/>입력 시각 비교"] t3@--> c3("노트 판정")
    a4("블록 조립") s4@--> b4["Automade<br/>코드 생성"] t4@--> c4("웹사이트")
  end
  s1@{ step: 1 }
  s2@{ step: 1 }
  s3@{ step: 1 }
  s4@{ step: 1 }
  t1@{ step: 2 }
  t2@{ step: 2 }
  t3@{ step: 2 }
  t4@{ step: 2 }
  classDef in fill:#0C1B30,stroke:#547193,color:#F3F8FF
  classDef op fill:#161B37,stroke:#7181FC,color:#FFFFFF,stroke-width:2px
  class a1,a2,a3,a4 in
  class b1,b2,b3,b4 op
  style stage fill:#080D21,stroke:#29355D,rx:18,ry:18
  style c1 fill:#C3A3FF,stroke:#C3A3FF,color:#170936
  style c2 fill:#51EDFF,stroke:#51EDFF,color:#021E28
  style c3 fill:#FF87C3,stroke:#FF87C3,color:#320923
  style c4 fill:#A4FBA4,stroke:#A4FBA4,color:#0B2C19
  linkStyle 0,1 stroke:#C3A3FF,stroke-width:2px
  linkStyle 2,3 stroke:#51EDFF,stroke-width:2px
  linkStyle 4,5 stroke:#FF87C3,stroke-width:2px
  linkStyle 6,7 stroke:#A4FBA4,stroke-width:2px
```

</div>

<p id="menu" align="center">
<a href="#sketch"><samp>01</samp>&nbsp;<b>2DSketcher</b></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="#campus"><samp>02</samp>&nbsp;<b>3D&nbsp;Campus</b></a>　
<a href="#rhythm"><samp>03</samp>&nbsp;<b>MuWorld</b></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="#automade"><samp>04</samp>&nbsp;<b>Automade</b></a>
</p>
<p id="guide" align="center"><sub>데모 4종 실행　<a href="https://raw.githubusercontent.com/kenitoa/kenitoa/main/README.md">README 원문</a> → <code>portfolio.html</code>로 저장 후 열기</sub></p>
<div id="projects">

<div id="sketch">
<a name="sketch"></a>
<h2><samp>01</samp>　2DSketcher</h2>
<p><strong>몸통을 고정하고 고개만 움직이는 2D 리깅</strong><br><samp>TypeScript · Electron · Qwen2.5</samp></p>
<p><a href="https://2dsketcher-promotion.vercel.app/"><b>원화와 메시 비교</b></a> · <a href="https://github.com/kenitoa/V-Sketcher">소스 코드</a></p>
<div id="editor">
<p align="center"><a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/experiments/phase04/README.md"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/kenitoa/V-Sketcher/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/experiments/phase04/results/external-premium-00.png">
  <img src="https://raw.githubusercontent.com/kenitoa/V-Sketcher/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/experiments/phase04/results/external-premium.gif" width="46%" alt="초기 외부 재생 실험에서 눈을 깜빡이고 고개를 움직이는 캐릭터">
</picture></a>
<a href="https://2dsketcher-promotion.vercel.app/"><img id="lumi" width="46%" src="https://raw.githubusercontent.com/kenitoa/V-Sketcher/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/Guide/lumi.webp" alt="보라색 단발의 루미 · 원화와 메시 비교 화면 열기"></a></p>
<p align="center"><sub>Inochi Session 재생 실험　/　편집기 예제 루미</sub></p>
</div>

<details>
<summary><strong>정점별 회전 가중치</strong></summary>

<p>머리 <b>6°</b> → 가중치 50% 지점 <b>3°</b> → 어깨 <b>0°</b></p>
<p><a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/packages/motion/index.ts#L81-L110">정점 가중치</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/packages/motion/geometry.ts#L38-L61">회전 계산</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/tests/motion.test.ts#L97-L129">몸통 고정 테스트</a></p>
</details>

<details>
<summary><strong>로컬 AI 대화 길이 관리</strong></summary>

<p>답변용 <b>320토큰</b> 확보 · 초과 시 오래된 문답부터 한 쌍씩 제거</p>
<p><a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/apps/desktop/character-chat.ts#L15-L39">토큰 계산</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/tests/character-chat.test.ts#L172-L202">메시지 축소 테스트</a></p>
</details>
<p class="back"><a href="#start">작품 목록</a>　<a href="#campus">다음 작품 · 3D Campus</a></p>
</div>

<div id="campus">
<a name="campus"></a>
<h2><samp>02</samp>　3D Campus</h2>
<p><strong>건물 15곳의 공식 좌표를 반영한 한신대 2D·3D 지도</strong><br><samp>TypeScript · Babylon.js · WGS84</samp></p>
<p><a href="https://hanshin-campus.vercel.app/"><b>캠퍼스 탐색</b></a> · <a href="https://kiseno3231.tistory.com/768">제작기</a> · <a href="https://github.com/kenitoa/-3D-">소스 코드</a></p>
<p id="views" align="center">
<a href="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-platform-2d.png"><img width="49%" src="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-platform-2d.png" alt="한신대 2D 안내도 크게 보기" loading="lazy"></a>
<a href="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/refinement-angle-preview.png"><img width="49%" src="https://raw.githubusercontent.com/kenitoa/-3D-/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/refinement-angle-preview.png" alt="같은 캠퍼스의 3D 조감도 크게 보기" loading="lazy"></a>
</p>

<div id="model">
<details>
<summary><strong>장공관 3D 회전</strong> · STL</summary>

<p><a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/models/janggong.js#L83-L130">장공관 모델</a> · 18개 부품으로 단순화한 비실측 모형</p>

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
<summary><strong>주요 건물 3곳의 위치</strong> · GeoJSON</summary>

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
<summary><strong>확대·축소 시 모델 깜빡임 방지</strong> · LOD</summary>

<p>80m 거리 테스트 · 화면 점유율 <b>11.5% 이상</b>에서 상세 모델, <b>8.5% 미만</b>에서 기본 모델로 전환</p>

<table>
<tr><th>비율</th><th>10%</th><th>12%</th><th>9%</th><th>8%</th></tr>
<tr><th>모델</th><td>기본</td><td>상세</td><td>상세</td><td>기본</td></tr>
</table>

<p><a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/scene/model-loader.ts#L78-L89">모델 선택 로직</a> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/tests/model-loader.test.mjs#L173-L181">전환 경계 테스트</a> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/scene/model-loader.ts#L254-L269">모델 수와 용량 제한</a></p>
</details>
<p class="back"><a href="#start">작품 목록</a>　<a href="#rhythm">다음 작품 · MuWorld</a></p>
</div>

<div id="rhythm">
<a name="rhythm"></a>
<h2><samp>03</samp>　MuWorld</h2>
<p><strong>화면이 멈춰도 실제 입력 시각으로 판정하는 리듬 게임</strong><br><samp>C# · WPF · WASAPI</samp></p>
<p><a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native.Tests/Program.cs#L108-L120"><b>30·60·120·240 FPS 판정 비교</b></a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native/Core/RhythmEngine.cs#L177-L204">판정 엔진</a> · <a href="https://github.com/kenitoa/MuWorld">소스 코드</a></p>
<p id="playback"><a href="https://github.com/kenitoa/MuWorld/tree/version-2"><img width="100%" src="https://raw.githubusercontent.com/kenitoa/MuWorld/b5e6999e4d2738fcf4a6eb0f36e703b9e1215d4d/media/image.png" alt="MuWorld 버전 2의 곡 선택 화면" loading="lazy"></a><br><sub>곡 선택 화면 · 버전 2</sub></p>
<p><strong>판정 퀴즈</strong>　종료 <kbd>2.000000초</kbd> · 키를 뗀 시각 <kbd>1.999999초</kbd></p>

<details>
<summary><kbd>1</kbd> 유지 PERFECT</summary>

<p>종료보다 1µs 빠릅니다.</p>
</details>

<details>
<summary><kbd>2</kbd> 유지 MISS</summary>

<p><strong>정답.</strong> 2초까지 눌러야 유지 성공.</p>
</details>

<details>
<summary><strong>지연 입력 재판정</strong></summary>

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

<p><a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native/Views/GameSession.cs#L59-L75">입력 동기화</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native.Tests/Program.cs#L103-L107">지연 테스트</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native.Tests/Program.cs#L295-L308">메모리 할당 검사</a></p>
</details>
<p class="back"><a href="#start">작품 목록</a>　<a href="#automade">다음 작품 · Automade</a></p>
</div>

<div id="automade">
<a name="automade"></a>
<h2><samp>04</samp>　Automade</h2>
<p><strong>블록 조립으로 소스 코드와 독립 실행 서버까지 생성</strong><br><samp>React · Node.js · SQLite</samp></p>
<p><a href="https://github.com/kenitoa/automade-web-site/blob/280fc6f283de81ed62dd5295033b7c8157abbfe0/src/runtime/SiteApp.tsx"><b>공통 렌더러</b></a> · <a href="https://github.com/kenitoa/automade-web-site">소스 코드</a></p>
<details>
<summary><strong>미리보기와 실제 사이트의 데이터 분리</strong></summary>

<p>미리보기 → 저장 생략　/　실제 문의 → SQLite 저장</p>
</details>
<p class="back"><a href="#start">처음으로</a>　<a href="#sketch">첫 작품 · 2DSketcher</a></p>
</div>
</div>

<div id="notes">
<h2>개발자 소개</h2>
<p><strong>김동민</strong> · <a href="https://github.com/kenitoa?tab=repositories&amp;type=public">전체 저장소</a> · <a href="https://kiseno3231.tistory.com/">개발 블로그</a> · <a href="https://kiseno3231.tistory.com/guestbook">방명록</a></p>
<p>IMT Group (구 라인즈그룹)　2026.07.15 – 2026.10.30</p>
<details>
<summary>다른 프로젝트와 글</summary>

<ul>
<li><a href="https://github.com/kenitoa/CozyNote">CozyNote</a> · 메모 30개 버전 복원</li>
<li><a href="https://github.com/kenitoa/AI-Librarian-Agent">AI Librarian Agent</a> · 도서 검색과 개인별 취향 기억</li>
<li><a href="https://github.com/kenitoa/War-Achive">War-Achive</a> · 지도와 연표로 탐색하는 전쟁 기록</li>
</ul>
<p><a href="https://kiseno3231.tistory.com/849">React.memo, useMemo, useCallback을 구분하는 법</a><br><a href="https://kiseno3231.tistory.com/852">Vue에서 provide/inject와 Pinia로 상태 관리하기</a></p>

</details>
</div>
</div>

<details id="source">
<summary><strong>인터랙티브 데모 소스</strong> · Canvas / WebGL 2</summary>

<p>축소 데모 4종 · 원화와 스크린샷은 공개 저장소에서 로드</p>

```html
<style>
  :root {
    color-scheme:dark;
    --base:#060916; --panel:#0d1429; --layer:#141f3b; --line:#303b5a;
    --ink:#f4f6ff; --muted:#aebfdf; --cyan:#51edff; --purple:#c3a3ff; --pink:#ff87c3; --green:#a4fba4;
    --tone:var(--purple); --accent:var(--cyan); --link:var(--purple);
    --pad:clamp(16px,4vw,58px); --radius:12px; --ease:cubic-bezier(.19,.78,.23,1);
    --fast:180ms var(--ease); --mono:ui-monospace,Consolas,monospace;
  }
  * { box-sizing:border-box }
  [hidden],#source,#guide { display:none !important }
  body { margin:0; color:var(--ink); background:var(--base); font:16px/1.75 system-ui,"Malgun Gothic",sans-serif;
    word-break:keep-all; overflow-wrap:anywhere }
  #portfolio { max-width:1390px; margin:auto; padding:0 var(--pad) 3rem }
  :is(h1,h2,p,ul) { margin:0 }
  p,ul { margin-top:1em }
  ul { padding-left:1.2em }
  a { color:var(--tone); text-underline-offset:.28em }
  a:hover { color:white }
  img { display:block; max-width:100%; height:auto; border-radius:var(--radius) }
  button,input { font:inherit; accent-color:var(--tone) }
  button { min-height:44px; min-width:44px; cursor:pointer; background:var(--layer); color:var(--ink); font-weight:650;
    border:1px solid var(--line); border-radius:8px; padding:.55em .9em; transition:background var(--fast),border-color var(--fast),transform var(--fast) }
  button:hover { border-color:var(--tone) }
  button:active { transform:scale(.97) }
  button[aria-pressed=true] { background:var(--tone); color:var(--base) }
  :focus-visible { outline:3px solid var(--cyan); outline-offset:4px }
  input:disabled { opacity:.45 }
  #start { position:relative; isolation:isolate; padding:clamp(28px,3vw,49px) 0; border-bottom:1px solid var(--line) }
  #start p,#start h1 { text-align:left }
  #start :is(#edition,#lead,h1) { pointer-events:none }
  #edition { margin:0; font:600 .76rem var(--mono); letter-spacing:.19em; color:var(--cyan) }
  #start h1 { font:850 clamp(3.5rem,6.75vw,6.6rem)/.9 Arial,sans-serif; letter-spacing:-.075em; margin:.3em 0 .22em }
  h1 span:first-child { display:block }
  h1 span:nth-child(2) { color:var(--tone); font-weight:400; letter-spacing:0; font-size:.75em; vertical-align:.1em }
  h1 span:last-child { color:transparent; background:linear-gradient(105deg,#edfaff,var(--cyan),var(--purple)); background-clip:text }
  #lead { font-size:clamp(.91rem,1.23vw,1.06rem); max-width:49%; text-wrap:balance }
  #featured { margin:.3rem 0 0; width:fit-content; font-size:.9rem; font-weight:650 }
  #featured a { display:inline-block; line-height:44px; margin-right:.5em }
  #field { position:absolute; inset:0 0 0 auto; width:58%; overflow:hidden; z-index:-1 }
  #field canvas { display:block; width:100%; height:100%; touch-action:pan-y; cursor:crosshair }
  #pulse { position:absolute; bottom:22px; right:0; background:#070c20cc; color:var(--cyan);
    border-color:#3d768f; border-radius:99px; font-size:.83rem; padding:.5em 1.4em }
  #pulse:hover { color:var(--base); background:var(--cyan) }
  #menu { display:grid; grid-template-columns:repeat(4,1fr); margin:0; border-bottom:1px solid var(--line); scroll-margin-top:12px }
  #menu a { display:flex; justify-content:center; align-items:center; gap:.14em; position:relative; padding:1.2em .25em;
    text-decoration:none; color:var(--muted); transition:background var(--fast),color var(--fast) }
  #menu a:nth-child(1) { --key:var(--purple) }
  #menu a:nth-child(2) { --key:var(--cyan) }
  #menu a:nth-child(3) { --key:var(--pink) }
  #menu a:nth-child(4) { --key:var(--green) }
  #menu a::after { content:""; position:absolute; inset:auto 0 -1px; height:3px; background:var(--key);
    transform:scaleX(0); transition:transform 320ms var(--ease); box-shadow:0 0 16px var(--key) }
  #menu a:is([aria-current],:hover) { background:linear-gradient(transparent,color-mix(in srgb,var(--key) 12%,transparent)); color:var(--ink) }
  #menu a:is([aria-current],:hover)::after { transform:scaleX(1) }
  #menu samp,h2 samp { color:var(--key,var(--tone)); font:600 .8rem var(--mono) }
  #signal { display:grid; grid-template-columns:1fr minmax(20px,.8fr) 1.15fr minmax(20px,.8fr) 1fr;
    gap:1rem; margin:1.75rem auto; align-items:center; max-width:990px }
  #signal div { text-align:center; font-weight:700; line-height:1.3 }
  #signal small { display:block; color:var(--muted); font:.7rem var(--mono); letter-spacing:.2em; margin-bottom:.7em }
  #signal div:last-child { color:var(--tone) }
  #signal i { display:block; position:relative; height:2px; background:linear-gradient(90deg,var(--line),var(--tone)) }
  #signal i::after { content:""; position:absolute; right:0; width:7px; height:7px; top:-3px;
    border:solid var(--tone); border-width:2px 2px 0 0; transform:rotate(45deg) }
  #signal i b { width:9px; height:9px; position:absolute; top:-4px; left:0; border-radius:50%; background:white;
    box-shadow:0 0 8px 3px var(--tone),0 0 22px 6px var(--tone); opacity:0 }
  #projects>div { display:grid; grid-template-columns:minmax(0,1.65fr) minmax(290px,1fr); gap:1.4em;
    align-items:start; padding:clamp(15px,2.2vw,30px); background:linear-gradient(125deg,color-mix(in srgb,var(--tone) 8%,var(--panel)),var(--panel) 55%);
    border:1px solid var(--line); border-radius:20px; scroll-margin-top:1em }
  #projects>div>a[name] { display:none }
  .description { grid-column:2; grid-row:1; min-width:0 }
  .demo { grid-column:1; grid-row:1; align-self:center; min-width:0 }
  .extra { grid-column:1/-1; width:100%; min-width:0 }
  h2 { font-size:clamp(1.55rem,2.9vw,2.75rem); line-height:1.14; letter-spacing:-.045em }
  h2 samp { vertical-align:middle }
  .description strong { font-size:1.12em; line-height:1.55; text-wrap:balance }
  .description samp { display:inline-block; margin-top:.4rem; color:var(--tone); font:600 .84rem/1.6 var(--mono) }
  .description p:nth-of-type(2) { font-size:.91rem; line-height:2 }
  .description p:nth-of-type(2) a { display:inline-block }
  .description p:nth-of-type(2) a:first-child { border-radius:8px; padding:.6em 1em; text-decoration:none;
    background:var(--tone); color:var(--base); font-weight:700; margin:.3em 0 }
  #views,#editor p:first-child { display:flex; gap:1rem; align-items:center; justify-content:center; margin:0 }
  #views a { width:50% }
  #editor p:first-child a { width:min(46%,330px) }
  #editor img,#views img { width:100% }
  #editor sub,#playback sub { color:var(--muted) }
  #playback img { max-width:780px; margin:auto }
  .back { display:flex; justify-content:space-between; flex-wrap:wrap; border-top:1px solid var(--line); gap:1em; padding-top:1em }
  .back a { text-decoration:none; padding:.45em 0 }
  details { border-top:1px solid var(--line); padding:0 .3em }
  details[open] { padding-bottom:1em }
  summary { cursor:pointer; padding:.9em 0; font-weight:550 }
  summary:hover,summary::marker { color:var(--tone) }
  details p { max-width:60em; color:var(--muted) }
  details p:first-of-type { margin-top:.25rem }
  #notes { margin-top:2rem; color:var(--muted) }
  #notes h2 { font-size:1.3rem; color:var(--ink) }
  #notes details { margin-top:1em }
  table { width:min(100%,550px); text-align:center; margin-top:.7em; border-collapse:collapse; font-size:.85rem }
  td,th { padding:.4em .2em; border-bottom:1px solid var(--line) }
  kbd { padding:.15em .42em; font:700 .9em var(--mono); border:1px solid #495675; border-bottom-width:3px; border-radius:5px }
  .tools { display:flex; gap:.5em; align-items:center; flex-wrap:wrap; font-size:.87rem; padding:1em 0 0 }
  label { display:flex; align-items:center; gap:.75em; font-size:.92rem; flex:1; min-width:135px }
  input[type=range] { width:100%; min-width:60px; flex:1; height:44px; margin:0; cursor:pointer }
  output { display:block; font-weight:650; color:var(--tone); font-variant-numeric:tabular-nums }
  #scene,#weights,#judge,#builder { background:radial-gradient(ellipse at top,color-mix(in srgb,var(--tone) 13%,var(--base)),var(--base) 75%);
    padding:1em; border:1px solid var(--line); border-radius:var(--radius); overflow:hidden }
  #scene { position:relative; background-color:#091528 }
  #scene small { display:block; font:600 .8rem var(--mono); letter-spacing:.14em; color:var(--cyan) }
  #scene canvas,#weights canvas { display:block; width:100%; height:auto; touch-action:pan-y; cursor:ew-resize }
  #scene canvas { aspect-ratio:1.95; cursor:grab }
  #scene canvas:active { cursor:grabbing }
  #hint { margin:0; font-size:.83rem; text-align:center; color:var(--muted) }
  #weights canvas { aspect-ratio:2.4 }
  #weights div { display:flex; justify-content:space-around; font-weight:600; color:var(--muted); font-size:.9rem }
  #weights label { margin:.8em 0 }
  #weights output { width:3em; text-align:right }
  #weights button { width:100% }
  #plot { position:relative; height:220px; margin:1em auto; background-color:var(--base);
    background-image:linear-gradient(#56dbff14 1px,transparent 1px),linear-gradient(90deg,#56dbff14 1px,transparent 1px) }
  #plot button { position:absolute; transform:translate(-50%,-50%); min-width:0; white-space:nowrap; font-size:.8rem; padding:.45em }
  #plot button::before { content:""; position:absolute; left:50%; top:-10px; width:8px; height:8px; background:var(--cyan);
    border-radius:100%; box-shadow:0 0 10px var(--cyan); transform:translateX(-50%) }
  #plot button:nth-child(2) { transform:translate(-50%,calc(-150% - 12px)) }
  #plot button:nth-child(2)::before { top:calc(100% + 4px) }
  #scale { position:absolute; bottom:12px; left:10px; white-space:nowrap; border-bottom:2px solid; font:12px/1.8 var(--mono) }
  #judge button { flex:1 }
  #judge small { color:var(--muted) }
  #judge output { padding:.7em 0; font:600 1.03em/1.7 var(--mono) }
  #lane { position:relative; height:80px; margin:1.2em 0; background:repeating-linear-gradient(90deg,#1d2446 0 1px,transparent 1px 5%); overflow:hidden }
  #lane::before { content:""; position:absolute; height:14px; left:10%; width:65%; top:34px; border-radius:10px;
    background:linear-gradient(90deg,#615fff,var(--pink)); box-shadow:0 0 20px #ff87c399 }
  #lane::after { content:""; position:absolute; top:0; bottom:0; left:75%; border-left:2px dashed white }
  #lane span { position:absolute; top:0; bottom:0; width:4px; background:var(--cyan); box-shadow:0 0 8px var(--cyan) }
  #blocks { display:grid; gap:8px; border-radius:8px; background:#edf6f2; color:#081420; padding:1em }
  #blocks b { font-size:clamp(1.25em,3vw,2.5em); letter-spacing:-.05em; line-height:1.2; padding:.6em; background:#b9e5f4 }
  #blocks span { display:grid; place-items:center; padding:.5em; background:#0e2356; color:#fff; font-weight:bold }
  #blocks small { padding:.75em; background:#cde8a5; font:600 .83rem var(--mono) }
  #blocks.mosaic { grid-template-columns:1.4fr 1fr }
  #blocks.mosaic b { grid-row:span 2 }
  #builder button { flex:auto }
  @media(max-width:900px) {
    #projects>div { display:block }
    .demo { margin:1em auto }
    #start h1 { font-size:clamp(3rem,8vw,5rem) }
    #signal { gap:.62em }
  }
  @media(max-width:640px) {
    #start { padding:22px 0 12px }
    #edition { font-size:.7rem; letter-spacing:.1em }
    #start h1 { font-size:clamp(2.5rem,12.5vw,4.2rem) }
    #lead { max-width:none; font-size:.9em }
    #featured { font-size:.83rem }
    #field { position:relative; width:100%; height:145px; margin-bottom:28px }
    #pulse { bottom:6px; font-size:.76rem }
    #menu { grid-template-columns:1fr 1fr }
    #menu a { font-size:.88em; padding:.85em .22em }
    #signal { font-size:.78rem; gap:7px; grid-template-columns:1fr 22px 1.25fr 22px 1fr; margin:1.1rem 0 }
    #signal small { font-size:.57rem; letter-spacing:.1em }
    #signal i::after { width:5px; height:5px; top:-2px }
    #projects>div { padding:14px }
    .description p,details { font-size:.91rem }
    .tools label { flex-basis:100% }
    .tools button { flex:auto; font-size:.81rem; padding:.5em }
    #scene canvas { aspect-ratio:1.3 }
    #weights,#judge,#builder,#scene { padding:.65em }
    #plot button { font-size:.72rem; padding:.2em }
    #plot { margin-inline:-6px }
    #signal div { overflow-wrap:anywhere }
    #views,#editor p:first-child { gap:6px }
  }
  @media(prefers-reduced-motion:reduce) {
    *,*::after { transition:none!important }
    button:active { transform:none }
  }
</style>
<div id="studio">
  <div id="scene">
    <small>JANGGONG HALL</small>
    <canvas tabindex="0" aria-label="장공관 축소 모형" aria-describedby="hint"></canvas>
    <p id="hint">시점 조절 · 드래그 / 방향키</p>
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
  <small>점선 = 2초　/　‘뗌 도착’ 선택 후 시각 조절</small>
  <label>뗀 시각 <input type="range" min="1999990" max="2000010" value="1999999" aria-label="뗀 시각, 마이크로초"></label>
  <output></output>
</div>
<div id="field"><canvas aria-hidden="true"></canvas></div>
<button id="pulse" type="button">신호 재생</button>
<div id="signal">
  <div><small>INPUT</small><strong></strong></div><i aria-hidden="true"><b></b></i>
  <div><small>PROCESS</small><strong></strong></div><i aria-hidden="true"><b></b></i>
  <div><small>OUTPUT</small><strong></strong></div>
</div>
<div id="builder">
  <div id="blocks">
    <b>Selected works</b>
    <span>01　Motion　/　02　Space</span>
    <small>CONTACT　 /　 STUDIO</small>
  </div>
  <div class="tools">
    <button type="button" aria-pressed="true">작품 목록</button>
    <button type="button" aria-pressed="false">두 단으로</button>
    <button type="button" aria-pressed="false">제목을 아래로</button>
  </div>
</div>
<div id="weights">
  <canvas role="img" aria-label="왼쪽 격자는 통째로 회전하고 오른쪽 격자는 아래 두 줄이 고정됩니다."></canvas>
  <div><span>전체 회전</span><span>몸통 고정</span></div>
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
document.title = 'INPUT → RESPONSE · Interactive Portfolio';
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
    info.textContent = i === 0 ? '건물 선택 → 장공관과의 직선거리' :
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
  vec3 stone = vec3(.70,.82,1.);
  vec3 bronze = vec3(.36,.97,1.);
  vec3 roof = vec3(.31,.33,.69);
  vec3 glass = mix(vec3(.05,.11,.30),vec3(.16,.75,1.),fract(pos.z*.1));
  if(part == 0){
    vec2 seam = smoothstep(vec2(.45),vec2(.5),abs(fract(pos.xy/6.)-.5));
    float grout = max(seam.x,seam.y);
    return vec3(.11,.22,.43) + grout*.15;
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
    if(part == 8 || part == 9) return vec3(.48,.52,.87);
  }
  return stone;
}
void main(){
  float direct = max(0.,dot(n,normalize(vec3(-.68,-.83,1.45))));
  vec3 color = surface() * (.67 + .085*n.z - .07*n.x + .37*direct*visibility());
  if(wire){
    vec3 edges = smoothstep(vec3(0.),fwidth(bary)*1.1,bary);
    float interior = min(edges.x,min(edges.y,edges.z));
    color = mix(vec3(.39,1.,1.),mix(color,vec3(.01,.04,.18),.82),interior);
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
    byId('hint').textContent = '시점 조절 · 드래그 / 방향키';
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

// Draw a perspective projection of a torus knot. Only a short pulse or user input schedules frames.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const routeInfo = {
  sketch: { input:'그림 한 장', process:'메시 변형', tone:'purple' },
  campus: { input:'시점과 층', process:'3D 렌더링', tone:'cyan' },
  rhythm: { input:'키 입력', process:'입력 시각 비교', tone:'pink' },
  automade: { input:'블록 선택', process:'화면 구성', tone:'green' }
};
function mountField() {
  const field = byId('field'), canvas = field.querySelector('canvas');
  const brush = canvas.getContext('2d');
  if (!brush) { field.remove(); byId('pulse').remove(); return () => {}; }
  const tau = 2*Math.PI, samples = 228;
  const wave = new Float32Array(4*(samples+1));
  for (let i=0; i<=samples; i++) {
    const t = tau*i/samples;
    wave.set([Math.sin(2*t),Math.cos(2*t),Math.sin(3*t),Math.cos(3*t)],4*i);
  }
  let spin=0, pitch=.58, twist=-.1, start=0, frame=0, gradient;
  function paint(now) {
    frame = 0;
    const p = still.matches || !start ? 1 : Math.min(1,(now-start)/2000);
    const swell = Math.sin(Math.PI*p);
    const theta = twist + spin + 1.65*swell;
    const sin = Math.sin(theta), cos = Math.cos(theta);
    const tilt = pitch + .32*swell, up = Math.cos(tilt), down = Math.sin(tilt);
    const {width:w,height:h} = canvas;
    const radius = Math.min(.46*h,.29*w);
    brush.clearRect(0,0,w,h);
    brush.globalCompositeOperation='lighter';
    brush.strokeStyle = gradient;
    for(let j=0;j<46;j++) {
      const a = j*tau/46 + swell, m = Math.sin(a), n = Math.cos(a);
      const r = .59 + .104*m;
      const phase = a*.14 + .45*swell;
      const u = Math.cos(phase), v = Math.sin(phase);
      brush.beginPath();
      for(let i=0;i<=samples;i++) {
        const k = i*4;
        const waveZ = wave[k+2]*u + wave[k+3]*v;
        const ring = r + (.235+.06*swell)*(wave[k+3]*u-wave[k+2]*v);
        const x = ring*(wave[k+1]*cos-wave[k]*sin);
        const y = ring*(wave[k]*cos+wave[k+1]*sin);
        const z = .38*waveZ+.125*n;
        const scale = radius / (1-.32*(y*down+z*up));
        const px = .5*w+1.56*x*scale, py=.49*h+(y*up-z*down)*scale;
        if (i===0) brush.moveTo(px,py); else brush.lineTo(px,py);
      }
      const beam = Math.max(0,1-Math.abs(p*52-j-3)/4);
      brush.globalAlpha = Math.min(.96,.18 + .19*(.5+.5*n)+.62*beam);
      brush.lineWidth = Math.max(.85,w/940)*(1+beam*1.8);
      brush.stroke();
    }
    brush.globalAlpha=1;
    if(p<1 && !document.hidden) frame=requestAnimationFrame(paint);
  }
  function request() { if(!frame) frame=requestAnimationFrame(paint); }
  function play() {
    const style = getComputedStyle(document.documentElement);
    gradient = brush.createLinearGradient(0,0,canvas.width,.22*canvas.height);
    gradient.addColorStop(0,style.getPropertyValue('--purple'));
    gradient.addColorStop(.36,'#2d48ff');
    gradient.addColorStop(.62,style.getPropertyValue('--tone'));
    gradient.addColorStop(1,'#11e5ff');
    spin += .34;
    start = performance.now();
    request();
  }
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio,1.7);
    canvas.width = Math.round(field.clientWidth*ratio);
    canvas.height = Math.round(field.clientHeight*ratio);
    play();
  }).observe(field);
  canvas.onpointermove = e => {
    if (still.matches) return;
    const box = canvas.getBoundingClientRect();
    pitch = (e.clientY-box.top)/box.height*1.6-.2;
    twist = (e.clientX-box.left)/box.width*2.6-1.3;
    request();
  };
  canvas.onpointerdown = play;
  still.addEventListener('change',request);
  return play;
}

function mountBuilder() {
  const preview = byId('blocks'), buttons = byId('builder').querySelectorAll('button');
  const projects = preview.querySelector('span');
  const title = preview.querySelector('b');
  buttons[0].onclick = () => {
    projects.hidden = !projects.hidden;
    buttons[0].setAttribute('aria-pressed',!projects.hidden);
  };
  buttons[1].onclick = () => {
    const mosaic = preview.classList.toggle('mosaic');
    buttons[1].setAttribute('aria-pressed',mosaic);
  };
  buttons[2].onclick = () => {
    const reversed = title === preview.firstElementChild;
    if(reversed) preview.append(title); else preview.prepend(title);
    buttons[2].setAttribute('aria-pressed',reversed);
  };
}

function mountExhibit() {
  const signals = byId('signal'), tabs = byId('menu');
  byId('paths').remove();
  tabs.after(signals);
  byId('start').append(byId('field'),byId('pulse'));
  for (const node of [...tabs.childNodes]) if(node.nodeType===Node.TEXT_NODE) node.remove();
  tabs.setAttribute('role','navigation');
  tabs.setAttribute('aria-label','작품');
  const links = [...tabs.querySelectorAll('a')];
  const panels = [...byId('projects').children];
  const play = mountField();
  const stageById = {sketch:'weights',campus:'model',rhythm:'replay',automade:'builder'};
  for (const panel of panels) {
    const heading = panel.querySelector('h2');
    const intro = heading.nextElementSibling, links = intro.nextElementSibling;
    const description = document.createElement('div');
    description.className = 'description';
    description.append(heading,intro,links);
    const demo = byId(stageById[panel.id]);
    demo.classList.add('demo');
    const extra = document.createElement('div');
    extra.className = 'extra';
    demo.remove();
    while(panel.children.length>1) extra.append(panel.children[1]);
    panel.append(description,demo,extra);
  }
  const nodes = [...signals.querySelectorAll('strong')];
  const wires = [...signals.querySelectorAll('i b')];
  const output = signals.lastElementChild;
  function showResponse(panel) {
    if (panel.id==='sketch') nodes[2].textContent='기울기 '+byId('weights').querySelector('input').value+'°';
    if (panel.id==='campus' && !byId('wire')) nodes[2].textContent='조감도';
    if (panel.id==='campus' && byId('wire')) nodes[2].textContent=byId('wire').getAttribute('aria-pressed')==='true' ? '삼각망' :
      byId('split').valueAsNumber ? '층 분리 '+byId('split').value+'%' : '건물 외관';
    if (panel.id==='rhythm') nodes[2].textContent=byId('judge').querySelector('output').value.split('·').at(-1).trim();
    if (panel.id==='automade') nodes[2].textContent=byId('blocks').classList.contains('mosaic') ? '두 단 구성' : '한 단 구성';
  }
  let last = -1000;
  function trace() {
    if (still.matches) return;
    for (const [i,dot] of wires.entries()) {
      dot.getAnimations().forEach(a=>a.cancel());
      dot.animate([{left:'0%',opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.86},{left:'96%',opacity:0}],
        {duration:480,delay:i*460,easing:'ease-in-out'});
    }
    output.getAnimations().forEach(a=>a.cancel());
    output.animate([{transform:'scale(1)'},{transform:'scale(1.1)',textShadow:'0 0 16px var(--tone)'},{transform:'scale(1)'}],
      {duration:390,delay:850});
  }
  function select(id,scroll) {
    const active = panels.find(panel=>panel.id===id) || panels[0];
    const sequence = routeInfo[active.id];
    document.title = active.querySelector('h2').textContent.trim() + ' · GRAPHICS × GAMES';
    document.documentElement.style.setProperty('--tone','var(--'+sequence.tone+')');
    nodes[0].textContent = sequence.input;
    nodes[1].textContent = sequence.process;
    showResponse(active);
    for(const link of links) {
      if (link.hash === '#'+active.id) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    panels.forEach(panel=>panel.hidden=panel!==active);
    if(!still.matches) {
      active.getAnimations().forEach(a=>a.cancel());
      active.animate([{clipPath:'inset(0 86% 0 0)',opacity:.4},{clipPath:'inset(0)',opacity:1}],
        {duration:420,easing:'cubic-bezier(.16,1,.3,1)'});
    }
    if(scroll && (tabs.getBoundingClientRect().top < 0 || innerWidth < 901 || tabs.getBoundingClientRect().top > innerHeight*.6)) {
      tabs.scrollIntoView({block:'start'});
    }
    play();
    trace();
  }
  if (byId('pulse')) byId('pulse').onclick = () => { play(); trace(); };
  function activate(event) {
    const demo = event.target.closest('.demo');
    if(!demo) return;
    showResponse(demo.parentElement);
    if (performance.now()-last<1250) return;
    last=performance.now();
    trace();
  }
  byId('projects').addEventListener('click',activate);
  byId('projects').addEventListener('input',activate);
  byId('projects').addEventListener('keydown',activate);
  const sketch = byId('weights').querySelector('canvas');
  sketch.addEventListener('pointerdown',activate);
  sketch.addEventListener('pointermove',event=>{ if(event.buttons) activate(event); });
  function navigate() {
    const id=location.hash.slice(1);
    if (!id || id==='start') {
      if (!id) select(panels[0].id,false);
      scrollTo(0,0);
      return;
    }
    select(id,true);
  }
  for (const link of [...links,...document.querySelectorAll('.back a')]) {
    link.addEventListener('click',event=>{
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null,'',link.hash);
      navigate();
      if (link.closest('.back')) tabs.querySelector('[aria-current]').focus({preventScroll:true});
    });
  }
  addEventListener('hashchange',navigate);
  select(location.hash.slice(1),!!location.hash && location.hash!=='#start');
}

mountMap();
mountReplay();
mountWeights();
mountBuilder();
try { mountViewer(); }
catch {
  byId('model').textContent = '3D 회전에는 WebGL 2가 필요합니다.';
}
mountExhibit();
</script>
```

</details>
</html>
