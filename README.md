<!DOCTYPE html>
<html lang="ko">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<div id="portfolio">

<div id="intro">
<h1>김동민 <sub>kenitoa</sub></h1>
<p>웹과 Windows에서 그래픽 도구와 게임을 만듭니다. <a href="https://hanshin-campus.vercel.app/">한신대학교 3D 지도</a>와 <a href="https://2dsketcher-promotion.vercel.app/">2DSketcher의 캐릭터 미리보기</a>는 설치 없이 브라우저에서 열어 볼 수 있습니다.</p>
<p><a href="https://github.com/kenitoa?tab=repositories&amp;type=public">전체 저장소</a> · <a href="https://kiseno3231.tistory.com/">개발 블로그</a> · <a href="https://kiseno3231.tistory.com/guestbook">방명록</a></p>
</div>

<div id="campus">
<h2>한신대학교 3D 캠퍼스</h2>
<p>AI가 학교 조감도를 보고 건물 위치를 얼마나 잘 맞힐지 궁금해서 시작했습니다. 첫 모델에서는 한신어린이집이 장준하통일관에 너무 가까웠고 방향도 틀렸습니다. 지금은 학교가 공개한 안내 좌표와 추정한 건물 외곽을 구분해 표시합니다.</p>
<p><strong><a href="https://hanshin-campus.vercel.app/">캠퍼스 둘러보기</a></strong> · <a href="https://kiseno3231.tistory.com/768">첫 모델 제작기</a> · <a href="https://github.com/kenitoa/-3D-">GitHub</a></p>

<div id="model">
<details open>
<summary><strong>장공관 3D 모형</strong> · 드래그해서 돌려 보세요.</summary>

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

<p id="caption"><strong>장공관(본관)</strong> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/models/janggong.js#L83-L130">기존 3D 모델</a>에서 양쪽 날개와 층별 윤곽을 따서 만든 축소 모형입니다. 실제 치수와는 차이가 있습니다. <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/evidence/screenshots/desktop-refinement-public.png">프로젝트 화면 보기</a></p>
<p id="guide">이 README의 원문을 <code>portfolio.html</code>로 저장해 브라우저에서 열면 장공관을 층별로 분리해 볼 수 있습니다.</p>

<details>
<summary><strong>지도에서 세 건물의 위치 비교하기</strong></summary>

<p>장공관에서 동남쪽으로 가면 장준하통일관이 있고, 한신어린이집은 그보다 더 동남쪽에 있습니다. 아래 세 점은 학교가 안내하는 위치입니다.</p>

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
<summary><strong>확대와 축소에 서로 다른 전환 기준을 둔 이유</strong> · TypeScript, Babylon.js</summary>

<p>건물이 화면의 10%를 차지할 때 상세 모델을 불러온다고 가정해 보겠습니다. 카메라가 조금만 흔들려도 9.9%와 10.1%를 오가며 같은 건물을 계속 교체하게 됩니다.</p>
<p>그래서 가까워질 때는 11.5%까지 기다리고, 멀어질 때는 8.5% 아래로 내려가야 기본 모델로 돌아가게 했습니다. 카메라와 건물 사이의 거리를 80m로 고정한 테스트에서 화면 비율이 <code>10 → 12 → 9 → 8%</code>로 변하면 모델은 <strong>기본 → 상세 → 상세 → 기본</strong> 순으로 바뀝니다.</p>
<p><a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/scene/model-loader.ts#L78-L89">모델 선택 로직</a> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/tests/model-loader.test.mjs#L173-L181">전환 경계 테스트</a> · <a href="https://github.com/kenitoa/-3D-/blob/2165ba3fff106a69a840bcaf46d3bb1a85575078/src/scene/model-loader.ts#L254-L269">모델 수와 용량 제한</a></p>
</details>
</div>

<div id="rhythm">
<h2>MuWorld</h2>
<p><kbd>D</kbd> <kbd>F</kbd> <kbd>J</kbd> <kbd>K</kbd>로 연주하는 Windows용 리듬 게임입니다. <strong>제때 눌렀는데 화면이 잠깐 멈췄다면, 이미 뜬 MISS를 어떻게 고칠까요?</strong></p>
<p>키보드 입력은 별도 스레드에서 받습니다. 이미 판정한 구간의 입력이 뒤늦게 도착하면, 키를 누르고 뗀 시각에 맞춰 입력 기록을 다시 재생하고 달라진 판정만 돌려줍니다.</p>
<p><a href="https://github.com/kenitoa/MuWorld">MuWorld · WPF</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native/Core/RhythmEngine.cs#L177-L204">C# 판정 엔진</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native/Views/GameSession.cs#L59-L75">WASAPI와 입력 시각 동기화</a></p>

<details>
<summary><strong>1초부터 2초까지 누르는 긴 노트의 판정 추적하기</strong></summary>

<p>게임이 2.1초까지 진행된 뒤 입력이 두 번에 걸쳐 도착하는 테스트입니다. 키를 누른 순간과 끝까지 유지했는지를 따로 판정합니다.</p>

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

<p>종료 시각보다 1마이크로초 일찍 뗀 기록 때문에 유지 판정만 바뀝니다. 이 시간은 테스트에 넣은 값입니다. 별도 테스트에서는 같은 입력 기록을 30·60·120·240fps로 재생해 화면이 잠시 멈춰도 최종 판정이 일치하는지 확인합니다.</p>
<p><a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native.Tests/Program.cs#L103-L120">지연 입력과 프레임 정지 테스트</a> · <a href="https://github.com/kenitoa/MuWorld/blob/99e535574052497ac06e3f084be3cbf96b5810d6/native/MuWorld.Native.Tests/Program.cs#L295-L308">점수판 조회 시 메모리 할당 검사</a></p>
</details>
</div>

<div id="sketch">
<h2>2DSketcher</h2>
<p>그림 한 장에 움직임과 말투를 넣고, 내 PC에서 캐릭터와 대화하는 Electron 앱입니다. 방송할 때는 움직임과 대사 자막을 OBS로 보낼 수 있습니다.</p>
<p>캐릭터가 고개를 기울일 때 어깨까지 같이 돌아가면 어색합니다. 그림을 삼각형으로 나누고 정점마다 회전이 전달되는 비율을 다르게 줬습니다. 머리가 6° 기울 때 가중치가 절반인 지점은 3°만 움직이고, 0인 지점은 제자리에 남습니다.</p>
<p><strong><a href="https://2dsketcher-promotion.vercel.app/">원화와 메시 비교하기</a></strong> · <a href="https://github.com/kenitoa/V-Sketcher">소스 코드</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/packages/motion/geometry.ts#L38-L61">정점 변형 계산</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/tests/motion.test.ts#L97-L129">몸통 고정 테스트</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/evidence/phase14/release-motion.png">편집기 화면</a></p>

<details>
<summary><strong>로컬 AI와 대화가 길어지면 어떤 기록을 남길까?</strong></summary>

<p>Qwen에 보낼 대화를 구성할 때 답변에 쓸 320토큰을 먼저 남겨 둡니다. 이전 대화를 줄일 때는 질문과 답변을 한 쌍으로 덜어냅니다. 외부 모델이 문맥 길이 초과를 알리면 기록을 더 줄여 다시 요청합니다.</p>
<p><a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/apps/desktop/character-chat.ts#L15-L39">대화 길이 계산</a> · <a href="https://github.com/kenitoa/V-Sketcher/blob/3e752c1b87b41a3ab271f5b826d2ade5233e5b9c/tests/character-chat.test.ts#L172-L202">요청에 담긴 메시지를 8개에서 6개, 4개로 줄이는 테스트</a></p>
</details>
</div>

<div id="automade">
<h2>Automade Website Studio</h2>
<p>블록으로 조립한 사이트를 React 소스와 Node.js 서버까지 묶어서 내보내는 웹 편집기입니다. 편집기와 완성된 사이트가 같은 코드로 화면을 그립니다. 문의 폼을 미리보기에서 시험해도 운영 중인 SQLite에는 기록이 남지 않습니다.</p>
<p>배포가 끝났는데 응답을 받지 못한 경우도 다뤘습니다. 같은 요청이 다시 오면 저장한 배포 기록을 돌려줍니다. 요청 키는 같은데 릴리스나 작업이 달라졌다면 <code>409</code>로 거절합니다.</p>
<p><a href="https://github.com/kenitoa/automade-web-site">Automade 저장소</a> · <a href="https://github.com/kenitoa/automade-web-site/blob/280fc6f283de81ed62dd5295033b7c8157abbfe0/src/runtime/SiteApp.tsx">공통 렌더러</a> · <a href="https://github.com/kenitoa/automade-web-site/blob/280fc6f283de81ed62dd5295033b7c8157abbfe0/server/deploymentService.ts#L327-L358">중복 배포 방지</a> · <a href="https://github.com/kenitoa/automade-web-site/blob/280fc6f283de81ed62dd5295033b7c8157abbfe0/tests/deployment.test.ts#L148-L170">배포 요청 횟수 검증</a></p>
</div>

<div id="notes">
<h2>다른 작업과 글</h2>
<ul>
<li><a href="https://github.com/kenitoa/CozyNote">CozyNote</a>에서는 메모를 덮어써도 최근 30개 버전 중 하나로 되돌릴 수 있습니다.</li>
<li><a href="https://github.com/kenitoa/AI-Librarian-Agent">AI Librarian Agent</a>는 예제 도서 11권을 검색하고 실행 중 이용자별 취향을 기억합니다.</li>
<li><a href="https://github.com/kenitoa/War-Achive">War-Achive</a>에서는 지도와 연표를 따라 전쟁 기록과 원자료 출처를 찾아볼 수 있습니다.</li>
</ul>
<p><a href="https://kiseno3231.tistory.com/849">React.memo, useMemo, useCallback을 구분하는 법</a><br><a href="https://kiseno3231.tistory.com/852">Vue에서 provide/inject와 Pinia로 상태 관리하기</a></p>
<p><strong>경력</strong>　IMT Group (구 라인즈그룹) · 2026.07.15 – 2026.10.30</p>
</div>

</div>

<details id="source">
<summary><strong>이 README의 브라우저용 코드 · WebGL 2, GLSL, JavaScript</strong></summary>

<p>파일을 <code>portfolio.html</code>로 저장해 열면 장공관의 층을 분리하거나, 건물 사이의 거리를 확인하거나, 긴 노트의 판정과 캐릭터의 회전 가중치를 시험할 수 있습니다. 모형과 지도는 위에서 쓴 STL과 GeoJSON을 그대로 읽습니다.</p>

```html
<style>
  :root {
    --paper:#fbfaf5; --ink:#182e29; --muted:#51635d; --line:#cfdbd3;
    --link:#096353; --accent:#a8411f; --sky:#e4eee6; --panel:#f1f4ef;
    --gap:clamp(20px,4.5vw,64px); --fast:180ms ease-out; --radius:6px;
    --mono:ui-monospace,Consolas,monospace;
    color-scheme:light;
  }
  * { box-sizing:border-box }
  body { margin:0; background:var(--paper); color:var(--ink);
    font:16px/1.85 system-ui,"Malgun Gothic",sans-serif; word-break:keep-all; overflow-wrap:anywhere }
  #portfolio { max-width:1200px; margin:auto; padding:0 var(--gap) 4em }
  #portfolio > div { padding:clamp(28px,5vw,62px) 0; border-bottom:1px solid var(--line) }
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
  #intro p:first-of-type { max-width:38em; color:var(--ink); line-height:1.8; font-size:clamp(1rem,1.8vw,1.18rem) }
  p:has(a),#caption { font-size:.92rem; color:var(--muted); line-height:2 }
  code,kbd { font:600 .92em var(--mono) }
  kbd { padding:.15em .4em; border:1px solid var(--line); border-bottom-width:3px; border-radius:var(--radius) }
  details { margin-top:1.1em; background:var(--panel); padding:0 1em; border-radius:var(--radius) }
  details + details { margin-top:.5em }
  details[open] { padding-bottom:1em }
  summary { cursor:pointer; padding:.74em 0; font-size:.95rem }
  summary::marker { color:var(--link) }
  details p:first-of-type { margin-top:.25em }
  #source, #guide { display:none }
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
  #weights { margin:1.3em 0 .4em; padding:1em; border:1px solid var(--line); border-radius:var(--radius) }
  #weights canvas { display:block; width:100%; aspect-ratio:2.4 }
  #weights div { display:flex; text-align:center; font-weight:600; font-size:.9rem }
  #weights span { flex:1 }
  #weights label { margin:1em 0 0; font-size:.92rem }
  #weights output { min-width:3em; text-align:right }
  #replay .tools { padding:0 0 .7em }
  #replay label { font-size:.92rem }
  @media(min-width:930px) {
    #portfolio > div { display:grid; grid-template-columns:31% minmax(0,1fr); column-gap:var(--gap); align-content:start }
    #portfolio > div > :not(h1,h2) { grid-column:2 }
    #portfolio > div > :nth-child(2) { margin-top:0 }
    #portfolio > #campus { grid-template-columns:32% minmax(0,1fr); grid-template-rows:auto auto 1fr auto auto }
    #campus > :is(h2,p:not(#caption)) { grid-column:1 }
    #campus > p:nth-child(2) { margin-top:1.3em }
    #model { grid-row:1/4; margin:0; align-self:start }
    #caption { grid-row:4; margin:.6em 0 .4em }
    #campus > details { grid-column:1/-1 !important }
    #campus details p { max-width:none }
  }
  @media(max-width:600px) {
    .tools label { flex-basis:100% }
    #scene canvas { aspect-ratio:1.28 }
    .tools button { flex:auto }
    #plot button { font-size:.75rem }
    p:has(a) a { display:inline-block; margin:.25em 0 }
  }
  @media(prefers-reduced-motion:reduce) { button { transition:none } }
  @media print { #portfolio { padding:0 } .tools,#hint { display:none } #portfolio > div { break-inside:avoid } }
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
  <label>뗀 시각 <input type="range" min="1999990" max="2000010" value="1999999" aria-label="뗀 시각, 마이크로초"></label>
  <output></output>
</div>
<div id="weights">
  <canvas role="img" aria-label="왼쪽 격자는 통째로 회전하고 오른쪽 격자는 아래 두 줄이 고정됩니다."></canvas>
  <div><span>전체 회전</span><span>아래쪽 고정</span></div>
  <label>기울기 <input type="range" min="-6" max="6" value="6" step="0.5"><output></output></label>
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
  byId('replay').replaceChildren(panel);
  const keys = panel.querySelectorAll('button');
  const release = panel.querySelector('input');
  let step = 2;
  function update() {
    keys.forEach((button, i) => button.setAttribute('aria-pressed', i === step));
    release.disabled = step !== 2;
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
  byId('sketch').children[2].after(demo);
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
    ctx.strokeStyle = '#8ca89e';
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
  slider.oninput = paint;
  new ResizeObserver(() => {
    const width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio,2));
    if (width && width !== canvas.width) {
      canvas.width = width;
      canvas.height = Math.round(width/2.4);
    }
    paint();
  }).observe(canvas);
}

mountMap();
mountReplay();
mountWeights();
try { mountViewer(); }
catch (error) {
  byId('model').textContent = '이 환경에서는 3D 보기를 열 수 없습니다. 아래 프로젝트 화면을 확인해 주세요.';
  console.warn(error);
}
</script>
```

</details>
</html>
