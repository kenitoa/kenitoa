<a href="https://kenitoa.github.io/kenitoa/">
  <picture>
    <source media="(max-width: 620px)" srcset="docs/media/profile-mobile.svg">
    <img src="docs/media/profile.svg" width="1200" alt="Kenitoa’s Workstation. 캠퍼스 지도가 켜진 레트로 컴퓨터와 주황색 디스켓. 3D 작업실 열기">
  </picture>
</a>

# 김동민의 작업실

로컬 AI와 데스크톱 도구, 웹 3D와 게임을 만드는 <strong>김동민(kenitoa)</strong>입니다. 책을 찾는 질문이 도구 호출로 이어지고, 캠퍼스의 건물을 누르면 공간 정보가 열리는 인터페이스를 만듭니다.

**[3D 작업실 입장 ↗](https://kenitoa.github.io/kenitoa/)** · [전체 저장소](https://github.com/kenitoa?tab=repositories&type=public) · [개발 기록](https://kiseno3231.tistory.com/)

<details>
<summary><strong>GitHub에서 바로 디스켓을 3D로 돌려보기</strong></summary>

드래그해서 셔터와 뒷면의 허브를 살펴보세요. [디스켓 모델만 크게 열기](assets/project-disk.stl)

<!-- model:start -->
```stl
solid kenitoa_project_disk
  facet normal 0 1 0
    outer loop
      vertex -0.095 0.094 0.245
      vertex 0.095 0.094 0.245
      vertex 0.095 0.094 0.115
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.095 0.094 0.245
      vertex 0.095 0.094 0.115
      vertex -0.095 0.094 0.115
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.095 0.094 0.115
      vertex 0.095 0.094 0.115
      vertex 0.095 0.072 0.115
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.095 0.094 0.115
      vertex 0.095 0.072 0.115
      vertex -0.095 0.072 0.115
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.095 0.094 0.115
      vertex 0.095 0.094 0.245
      vertex 0.095 0.072 0.245
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.095 0.094 0.115
      vertex 0.095 0.072 0.245
      vertex 0.095 0.072 0.115
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.095 0.094 0.245
      vertex -0.095 0.094 0.245
      vertex -0.095 0.072 0.245
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.095 0.094 0.245
      vertex -0.095 0.072 0.245
      vertex 0.095 0.072 0.245
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.095 0.094 0.245
      vertex -0.095 0.094 0.115
      vertex -0.095 0.072 0.115
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.095 0.094 0.245
      vertex -0.095 0.072 0.115
      vertex -0.095 0.072 0.245
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.095 0.072 0.115
      vertex 0.095 0.072 0.115
      vertex 0.095 0.072 0.245
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.095 0.072 0.115
      vertex 0.095 0.072 0.245
      vertex -0.095 0.072 0.245
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.235 0.078 0.375
      vertex 0.235 0.078 0.375
      vertex 0.235 0.078 -0.015
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.235 0.078 0.375
      vertex 0.235 0.078 -0.015
      vertex -0.235 0.078 -0.015
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.235 0.078 -0.015
      vertex 0.235 0.078 -0.015
      vertex 0.235 0.052 -0.015
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.235 0.078 -0.015
      vertex 0.235 0.052 -0.015
      vertex -0.235 0.052 -0.015
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.235 0.078 -0.015
      vertex 0.235 0.078 0.375
      vertex 0.235 0.052 0.375
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.235 0.078 -0.015
      vertex 0.235 0.052 0.375
      vertex 0.235 0.052 -0.015
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.235 0.078 0.375
      vertex -0.235 0.078 0.375
      vertex -0.235 0.052 0.375
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.235 0.078 0.375
      vertex -0.235 0.052 0.375
      vertex 0.235 0.052 0.375
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.235 0.078 0.375
      vertex -0.235 0.078 -0.015
      vertex -0.235 0.052 -0.015
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.235 0.078 0.375
      vertex -0.235 0.052 -0.015
      vertex -0.235 0.052 0.375
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.235 0.052 -0.015
      vertex 0.235 0.052 -0.015
      vertex 0.235 0.052 0.375
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.235 0.052 -0.015
      vertex 0.235 0.052 0.375
      vertex -0.235 0.052 0.375
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.5 0.059 -0.5
      vertex -0.5 0.059 0.49
      vertex -0.47 0.059 0.52
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.5 0.059 -0.5
      vertex -0.47 0.059 0.52
      vertex 0.36 0.059 0.52
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.5 0.059 -0.5
      vertex 0.36 0.059 0.52
      vertex 0.5 0.059 0.38
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.5 0.059 -0.5
      vertex 0.5 0.059 0.38
      vertex 0.5 0.059 -0.5
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.5 0.059 -0.5
      vertex 0.5 0.059 -0.5
      vertex 0.48 0.059 -0.52
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.5 0.059 -0.5
      vertex 0.48 0.059 -0.52
      vertex -0.48 0.059 -0.52
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.48 0.059 -0.52
      vertex 0.48 0.059 -0.52
      vertex 0.48 -0.059 -0.52
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.48 0.059 -0.52
      vertex 0.48 -0.059 -0.52
      vertex -0.48 -0.059 -0.52
    endloop
  endfacet
  facet normal 0.70711 0 -0.70711
    outer loop
      vertex 0.48 0.059 -0.52
      vertex 0.5 0.059 -0.5
      vertex 0.5 -0.059 -0.5
    endloop
  endfacet
  facet normal 0.70711 0 -0.70711
    outer loop
      vertex 0.48 0.059 -0.52
      vertex 0.5 -0.059 -0.5
      vertex 0.48 -0.059 -0.52
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.5 0.059 -0.5
      vertex 0.5 0.059 0.38
      vertex 0.5 -0.059 0.38
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.5 0.059 -0.5
      vertex 0.5 -0.059 0.38
      vertex 0.5 -0.059 -0.5
    endloop
  endfacet
  facet normal 0.70711 0 0.70711
    outer loop
      vertex 0.5 0.059 0.38
      vertex 0.36 0.059 0.52
      vertex 0.36 -0.059 0.52
    endloop
  endfacet
  facet normal 0.70711 0 0.70711
    outer loop
      vertex 0.5 0.059 0.38
      vertex 0.36 -0.059 0.52
      vertex 0.5 -0.059 0.38
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.36 0.059 0.52
      vertex -0.47 0.059 0.52
      vertex -0.47 -0.059 0.52
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.36 0.059 0.52
      vertex -0.47 -0.059 0.52
      vertex 0.36 -0.059 0.52
    endloop
  endfacet
  facet normal -0.70711 0 0.70711
    outer loop
      vertex -0.47 0.059 0.52
      vertex -0.5 0.059 0.49
      vertex -0.5 -0.059 0.49
    endloop
  endfacet
  facet normal -0.70711 0 0.70711
    outer loop
      vertex -0.47 0.059 0.52
      vertex -0.5 -0.059 0.49
      vertex -0.47 -0.059 0.52
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.5 0.059 0.49
      vertex -0.5 0.059 -0.5
      vertex -0.5 -0.059 -0.5
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.5 0.059 0.49
      vertex -0.5 -0.059 -0.5
      vertex -0.5 -0.059 0.49
    endloop
  endfacet
  facet normal -0.70711 0 -0.70711
    outer loop
      vertex -0.5 0.059 -0.5
      vertex -0.48 0.059 -0.52
      vertex -0.48 -0.059 -0.52
    endloop
  endfacet
  facet normal -0.70711 0 -0.70711
    outer loop
      vertex -0.5 0.059 -0.5
      vertex -0.48 -0.059 -0.52
      vertex -0.5 -0.059 -0.5
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.48 -0.059 -0.52
      vertex 0.48 -0.059 -0.52
      vertex 0.5 -0.059 -0.5
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.48 -0.059 -0.52
      vertex 0.5 -0.059 -0.5
      vertex 0.5 -0.059 0.38
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.48 -0.059 -0.52
      vertex 0.5 -0.059 0.38
      vertex 0.36 -0.059 0.52
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.48 -0.059 -0.52
      vertex 0.36 -0.059 0.52
      vertex -0.47 -0.059 0.52
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.48 -0.059 -0.52
      vertex -0.47 -0.059 0.52
      vertex -0.5 -0.059 0.49
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.48 -0.059 -0.52
      vertex -0.5 -0.059 0.49
      vertex -0.5 -0.059 -0.5
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.257 -0.0535 0.518
      vertex 0.303 -0.0535 0.518
      vertex 0.303 -0.0535 0.148
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.257 -0.0535 0.518
      vertex 0.303 -0.0535 0.148
      vertex -0.257 -0.0535 0.148
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.257 -0.0535 0.148
      vertex 0.303 -0.0535 0.148
      vertex 0.303 -0.0785 0.148
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.257 -0.0535 0.148
      vertex 0.303 -0.0785 0.148
      vertex -0.257 -0.0785 0.148
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.303 -0.0535 0.148
      vertex 0.303 -0.0535 0.518
      vertex 0.303 -0.0785 0.518
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.303 -0.0535 0.148
      vertex 0.303 -0.0785 0.518
      vertex 0.303 -0.0785 0.148
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.303 -0.0535 0.518
      vertex -0.257 -0.0535 0.518
      vertex -0.257 -0.0785 0.518
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.303 -0.0535 0.518
      vertex -0.257 -0.0785 0.518
      vertex 0.303 -0.0785 0.518
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.257 -0.0535 0.518
      vertex -0.257 -0.0535 0.148
      vertex -0.257 -0.0785 0.148
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.257 -0.0535 0.518
      vertex -0.257 -0.0785 0.148
      vertex -0.257 -0.0785 0.518
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.257 -0.0785 0.148
      vertex 0.303 -0.0785 0.148
      vertex 0.303 -0.0785 0.518
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.257 -0.0785 0.148
      vertex 0.303 -0.0785 0.518
      vertex -0.257 -0.0785 0.518
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex 0.11 -0.0735 0.457
      vertex 0.23 -0.0735 0.457
      vertex 0.23 -0.0735 0.217
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex 0.11 -0.0735 0.457
      vertex 0.23 -0.0735 0.217
      vertex 0.11 -0.0735 0.217
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0.11 -0.0735 0.217
      vertex 0.23 -0.0735 0.217
      vertex 0.23 -0.0865 0.217
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0.11 -0.0735 0.217
      vertex 0.23 -0.0865 0.217
      vertex 0.11 -0.0865 0.217
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.23 -0.0735 0.217
      vertex 0.23 -0.0735 0.457
      vertex 0.23 -0.0865 0.457
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.23 -0.0735 0.217
      vertex 0.23 -0.0865 0.457
      vertex 0.23 -0.0865 0.217
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.23 -0.0735 0.457
      vertex 0.11 -0.0735 0.457
      vertex 0.11 -0.0865 0.457
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.23 -0.0735 0.457
      vertex 0.11 -0.0865 0.457
      vertex 0.23 -0.0865 0.457
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex 0.11 -0.0735 0.457
      vertex 0.11 -0.0735 0.217
      vertex 0.11 -0.0865 0.217
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex 0.11 -0.0735 0.457
      vertex 0.11 -0.0865 0.217
      vertex 0.11 -0.0865 0.457
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex 0.11 -0.0865 0.217
      vertex 0.23 -0.0865 0.217
      vertex 0.23 -0.0865 0.457
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex 0.11 -0.0865 0.217
      vertex 0.23 -0.0865 0.457
      vertex 0.11 -0.0865 0.457
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.38 -0.0485 0.016
      vertex 0.38 -0.0485 0.016
      vertex 0.38 -0.0485 -0.444
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.38 -0.0485 0.016
      vertex 0.38 -0.0485 -0.444
      vertex -0.38 -0.0485 -0.444
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.38 -0.0485 -0.444
      vertex 0.38 -0.0485 -0.444
      vertex 0.38 -0.0735 -0.444
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.38 -0.0485 -0.444
      vertex 0.38 -0.0735 -0.444
      vertex -0.38 -0.0735 -0.444
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.38 -0.0485 -0.444
      vertex 0.38 -0.0485 0.016
      vertex 0.38 -0.0735 0.016
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.38 -0.0485 -0.444
      vertex 0.38 -0.0735 0.016
      vertex 0.38 -0.0735 -0.444
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.38 -0.0485 0.016
      vertex -0.38 -0.0485 0.016
      vertex -0.38 -0.0735 0.016
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.38 -0.0485 0.016
      vertex -0.38 -0.0735 0.016
      vertex 0.38 -0.0735 0.016
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.38 -0.0485 0.016
      vertex -0.38 -0.0485 -0.444
      vertex -0.38 -0.0735 -0.444
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.38 -0.0485 0.016
      vertex -0.38 -0.0735 -0.444
      vertex -0.38 -0.0735 0.016
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.38 -0.0735 -0.444
      vertex 0.38 -0.0735 -0.444
      vertex 0.38 -0.0735 0.016
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.38 -0.0735 -0.444
      vertex 0.38 -0.0735 0.016
      vertex -0.38 -0.0735 0.016
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.38 -0.0685 -0.0135
      vertex 0.38 -0.0685 -0.0135
      vertex 0.38 -0.0685 -0.0985
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.38 -0.0685 -0.0135
      vertex 0.38 -0.0685 -0.0985
      vertex -0.38 -0.0685 -0.0985
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.38 -0.0685 -0.0985
      vertex 0.38 -0.0685 -0.0985
      vertex 0.38 -0.0835 -0.0985
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.38 -0.0685 -0.0985
      vertex 0.38 -0.0835 -0.0985
      vertex -0.38 -0.0835 -0.0985
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.38 -0.0685 -0.0985
      vertex 0.38 -0.0685 -0.0135
      vertex 0.38 -0.0835 -0.0135
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.38 -0.0685 -0.0985
      vertex 0.38 -0.0835 -0.0135
      vertex 0.38 -0.0835 -0.0985
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.38 -0.0685 -0.0135
      vertex -0.38 -0.0685 -0.0135
      vertex -0.38 -0.0835 -0.0135
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.38 -0.0685 -0.0135
      vertex -0.38 -0.0835 -0.0135
      vertex 0.38 -0.0835 -0.0135
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.38 -0.0685 -0.0135
      vertex -0.38 -0.0685 -0.0985
      vertex -0.38 -0.0835 -0.0985
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.38 -0.0685 -0.0135
      vertex -0.38 -0.0835 -0.0985
      vertex -0.38 -0.0835 -0.0135
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.38 -0.0835 -0.0985
      vertex 0.38 -0.0835 -0.0985
      vertex 0.38 -0.0835 -0.0135
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.38 -0.0835 -0.0985
      vertex 0.38 -0.0835 -0.0135
      vertex -0.38 -0.0835 -0.0135
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.315 -0.068 -0.1715
      vertex 0.115 -0.068 -0.1715
      vertex 0.115 -0.068 -0.2045
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.315 -0.068 -0.1715
      vertex 0.115 -0.068 -0.2045
      vertex -0.315 -0.068 -0.2045
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.315 -0.068 -0.2045
      vertex 0.115 -0.068 -0.2045
      vertex 0.115 -0.084 -0.2045
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.315 -0.068 -0.2045
      vertex 0.115 -0.084 -0.2045
      vertex -0.315 -0.084 -0.2045
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.115 -0.068 -0.2045
      vertex 0.115 -0.068 -0.1715
      vertex 0.115 -0.084 -0.1715
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.115 -0.068 -0.2045
      vertex 0.115 -0.084 -0.1715
      vertex 0.115 -0.084 -0.2045
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.115 -0.068 -0.1715
      vertex -0.315 -0.068 -0.1715
      vertex -0.315 -0.084 -0.1715
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.115 -0.068 -0.1715
      vertex -0.315 -0.084 -0.1715
      vertex 0.115 -0.084 -0.1715
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.315 -0.068 -0.1715
      vertex -0.315 -0.068 -0.2045
      vertex -0.315 -0.084 -0.2045
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.315 -0.068 -0.1715
      vertex -0.315 -0.084 -0.2045
      vertex -0.315 -0.084 -0.1715
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.315 -0.084 -0.2045
      vertex 0.115 -0.084 -0.2045
      vertex 0.115 -0.084 -0.1715
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.315 -0.084 -0.2045
      vertex 0.115 -0.084 -0.1715
      vertex -0.315 -0.084 -0.1715
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.315 -0.068 -0.274
      vertex 0.025 -0.068 -0.274
      vertex 0.025 -0.068 -0.296
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.315 -0.068 -0.274
      vertex 0.025 -0.068 -0.296
      vertex -0.315 -0.068 -0.296
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.315 -0.068 -0.296
      vertex 0.025 -0.068 -0.296
      vertex 0.025 -0.084 -0.296
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.315 -0.068 -0.296
      vertex 0.025 -0.084 -0.296
      vertex -0.315 -0.084 -0.296
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.025 -0.068 -0.296
      vertex 0.025 -0.068 -0.274
      vertex 0.025 -0.084 -0.274
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 0.025 -0.068 -0.296
      vertex 0.025 -0.084 -0.274
      vertex 0.025 -0.084 -0.296
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.025 -0.068 -0.274
      vertex -0.315 -0.068 -0.274
      vertex -0.315 -0.084 -0.274
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0.025 -0.068 -0.274
      vertex -0.315 -0.084 -0.274
      vertex 0.025 -0.084 -0.274
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.315 -0.068 -0.274
      vertex -0.315 -0.068 -0.296
      vertex -0.315 -0.084 -0.296
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.315 -0.068 -0.274
      vertex -0.315 -0.084 -0.296
      vertex -0.315 -0.084 -0.274
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.315 -0.084 -0.296
      vertex 0.025 -0.084 -0.296
      vertex 0.025 -0.084 -0.274
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.315 -0.084 -0.296
      vertex 0.025 -0.084 -0.274
      vertex -0.315 -0.084 -0.274
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.4275 -0.0545 -0.383
      vertex -0.3525 -0.0545 -0.383
      vertex -0.3525 -0.0545 -0.455
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex -0.4275 -0.0545 -0.383
      vertex -0.3525 -0.0545 -0.455
      vertex -0.4275 -0.0545 -0.455
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.4275 -0.0545 -0.455
      vertex -0.3525 -0.0545 -0.455
      vertex -0.3525 -0.0755 -0.455
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex -0.4275 -0.0545 -0.455
      vertex -0.3525 -0.0755 -0.455
      vertex -0.4275 -0.0755 -0.455
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex -0.3525 -0.0545 -0.455
      vertex -0.3525 -0.0545 -0.383
      vertex -0.3525 -0.0755 -0.383
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex -0.3525 -0.0545 -0.455
      vertex -0.3525 -0.0755 -0.383
      vertex -0.3525 -0.0755 -0.455
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex -0.3525 -0.0545 -0.383
      vertex -0.4275 -0.0545 -0.383
      vertex -0.4275 -0.0755 -0.383
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex -0.3525 -0.0545 -0.383
      vertex -0.4275 -0.0755 -0.383
      vertex -0.3525 -0.0755 -0.383
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.4275 -0.0545 -0.383
      vertex -0.4275 -0.0545 -0.455
      vertex -0.4275 -0.0755 -0.455
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex -0.4275 -0.0545 -0.383
      vertex -0.4275 -0.0755 -0.455
      vertex -0.4275 -0.0755 -0.383
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.4275 -0.0755 -0.455
      vertex -0.3525 -0.0755 -0.455
      vertex -0.3525 -0.0755 -0.383
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex -0.4275 -0.0755 -0.455
      vertex -0.3525 -0.0755 -0.383
      vertex -0.4275 -0.0755 -0.383
    endloop
  endfacet
endsolid kenitoa_project_disk
```
<!-- model:end -->

</details>

<a name="selected-work"></a>

## 프로젝트 디스켓

제목을 선택하면 그 작품을 띄운 CRT가 열립니다. 본체를 드래그해 돌리고, 모형 옆의 주황색 디스켓을 누르면 다음 작품으로 넘어갑니다.

### [3D Campus ↗](https://kenitoa.github.io/kenitoa/#campus)

캠퍼스의 건물을 선택해 공간 정보를 찾습니다. 같은 자료를 2D 지도와 문자 목록으로도 탐색합니다. [저장소](https://github.com/kenitoa/-3D-) · [검증 기록](https://github.com/kenitoa/-3D-/blob/main/docs/validation.md)

### [AI Librarian Agent ↗](https://kenitoa.github.io/kenitoa/#librarian)

수업 자료의 도서 11권을 검색하고, 이용자별 독서 취향과 검색 결과를 답변에 반영합니다. [저장소](https://github.com/kenitoa/AI-Librarian-Agent) · [CMD 시연](https://youtu.be/6JLd9IuQius)

### [MuWorld ↗](https://kenitoa.github.io/kenitoa/#muworld)

음악을 분석해 채보를 편집하고, 플레이가 끝나면 입력 타이밍을 리플레이로 돌아봅니다. [저장소](https://github.com/kenitoa/MuWorld) · [이전 버전 검증 기록](https://github.com/kenitoa/MuWorld/blob/version-2/front%20interface/docs/quality-validation.md)

<details>
<summary>실제 프로젝트 화면과 시연 보기</summary>

- **3D Campus** · [데스크톱 QA 화면](https://raw.githubusercontent.com/kenitoa/-3D-/main/evidence/screenshots/refinement-live-desktop.png) · [모바일 QA 화면](https://raw.githubusercontent.com/kenitoa/-3D-/main/evidence/screenshots/refinement-live-mobile.png)
- **AI Librarian Agent** · [로컬 모델 시연](https://youtu.be/6JLd9IuQius) · [실모델 시나리오 코드](https://github.com/kenitoa/AI-Librarian-Agent/blob/main/validate_live.py)
- **MuWorld** · [이전 버전의 곡 선택 화면](https://raw.githubusercontent.com/kenitoa/MuWorld/version-2/media/image.png)

</details>

<a name="more-projects"></a>
<a name="project-archive"></a>

## 프로젝트 서랍

<details>
<summary><strong>로컬 AI와 언어 도구</strong></summary>

- [Local AI 초기 화면](assets/local-ai.png) · 모델 선택부터 대화와 실행 로그 확인까지 한곳에서 하는 Windows용 Ollama 작업공간의 UI 기록.
- [AI Librarian Agent](https://github.com/kenitoa/AI-Librarian-Agent) · 검색 도구, 이용자별 메모리, 답변 검증을 연결한 Python 에이전트.
- [Project-virtual-AI](https://github.com/kenitoa/Project-virtual-AI) · 협업 중인 캐릭터 제어 프로젝트. 비동기 요청 대기열과 취소된 요청의 늦은 응답 처리를 다룹니다.
- [text-to-make-question](https://github.com/kenitoa/text-to-make-question) · 조사와 어미 규칙을 사용해 한국어 평서문을 질문으로 변환하는 도구.

</details>

<details>
<summary><strong>데스크톱과 제작 도구</strong></summary>

- [CozyNote](https://github.com/kenitoa/CozyNote) · 메모를 쓰고 음악을 듣는 JavaFX 카페. 자동 저장, 이전 버전, 백업 복원을 지원합니다. [화면](assets/cozynote.png) · [카페 개편 기록](https://github.com/kenitoa/CozyNote/blob/main/docs/cafe-redesign.md)
- [Automade](https://github.com/kenitoa/automade-web-site) · 캔버스에서 화면을 편집하고 반응형 미리보기를 거쳐 독립 실행 패키지를 만드는 웹 제작 도구.
- [PC-search-all-file](https://github.com/kenitoa/PC-search-all-file) · 드라이브의 파일을 색인하고 이름과 경로로 검색하는 Python 도구.
- [auto-folder](https://github.com/kenitoa/auto-folder) · 문서에 적힌 트리와 제목에서 폴더 구조를 만드는 PowerShell 도구.

</details>

<details>
<summary><strong>공간, 게임, 아카이브</strong></summary>

- [3D Campus](https://github.com/kenitoa/-3D-) · Babylon.js 장면과 건물 검색, 공간 정보, 자료 검토를 연결한 캠퍼스 인터페이스.
- [MuWorld](https://github.com/kenitoa/MuWorld) · 채보 제작, 입력 보정, 플레이와 리플레이를 담은 C# 리듬게임.
- [War-Achive](https://github.com/kenitoa/War-Achive) · 출처가 있는 역사 자료를 주제와 연표로 탐색하는 웹·모바일 아카이브.
- [mini-project](https://github.com/kenitoa/mini-project) · 알고리즘 문서와 Python 학습 실험.
- [포크 저장소](https://github.com/kenitoa/-) · [hhs120121-gif의 원본](https://github.com/hhs120121-gif/-)에서 분기한 저장소.
- [kenitoa](https://github.com/kenitoa/kenitoa) · 지금 보고 있는 GitHub 프로필과 3D 작업실의 소스.

</details>

<a name="how-i-build"></a>
<a name="tools-in-practice"></a>

## 작업 노트

| 만드는 동안 신경 쓰는 것 | 프로젝트에서의 선택 |
| --- | --- |
| **근거를 따라갈 수 있는 답변** | AI Librarian에서 LangGraph 도구 결과와 이용자별 문맥을 연결하고, 답변을 보내기 전에 검증합니다. |
| **다시 열어도 이어지는 작업** | CozyNote의 JavaFX 편집기에서 SQLite에 저장한 메모의 이전 버전을 복원합니다. Automade에는 편집 중인 프로젝트를 저장하고 다시 여는 흐름을 두었습니다. |
| **같은 정보를 찾는 여러 경로** | 3D Campus에서 TypeScript와 Babylon.js로 건물 선택을 구현하고, 2D 지도와 문자 탐색에서도 공간 정보를 찾을 수 있게 했습니다. |

<details>
<summary>공개 저장소의 최근 push와 릴리스</summary>

아래 날짜는 GitHub에서 확인한 저장소 메타데이터입니다.

<!-- metadata:start -->
확인일: 2026-12-07 (UTC)

- [AI-Librarian-Agent](https://github.com/kenitoa/AI-Librarian-Agent) · 저장소 push: 2026-10-19 · 공개 릴리스 없음
- [CozyNote](https://github.com/kenitoa/CozyNote) · 저장소 push: 2026-09-29 · 공개 릴리스 없음
- [-3D-](https://github.com/kenitoa/-3D-) · 저장소 push: 2026-11-30 · 공개 릴리스 없음
<!-- metadata:end -->

</details>

<a name="find-me"></a>

[GitHub에서 김동민의 다른 작업 보기](https://github.com/kenitoa?tab=repositories&type=public) · [Tistory 개발 기록 읽기](https://kiseno3231.tistory.com/)
