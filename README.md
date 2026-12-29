# sangbeenpark.github.io

https://sangbeenpark.github.io/ 의 소스입니다. 빌드 과정이 없는 정적 사이트(static site)입니다.

| 파일 | 내용 |
| --- | --- |
| `index.html` | 소개, 연구 분야, 최근 소식 4건, 논문 |
| `news.html` | 전체 소식 |
| `presentations.html` | 발표, 슬라이드, 영상, 포스터 |
| `writing.html` | 에세이 |
| `vitae.html` | 이력 |
| `contact.html` | 연락처 |
| `ko/` | 위 여섯 페이지의 한국어 버전 |
| `style.css`, `site.js` | 디자인, 도식 전환 및 크게 보기 기능 |

- 소식 추가: `news.html` 맨 위에 추가하고, `index.html`의 최근 4건도 함께 바꿉니다.
- 이력서 교체: 같은 이름(`CV.pdf`)으로 바꾸고 `vitae.html`도 수정합니다.
- 한국어 버전: 영어 페이지를 고치면 `ko/`의 같은 이름 파일도 함께 고칩니다. 그림과 PDF는 바깥 폴더의 파일을 `../`로 같이 씁니다.
- 메뉴와 왼쪽 프로필은 영어 6개, 한국어 6개 HTML에 똑같이 들어 있으므로 함께 바꿉니다.
- 크게 보기: 링크의 `data-pages="a.jpg b.jpg"`에 적은 그림이 화면에서 바로 열립니다.
- `style.css`나 `site.js`를 수정하면 각 HTML의 `?v=...` 값도 바꿉니다. 그래야 방문자에게 새 디자인이 바로 보입니다.
- 이 저장소의 파일은 모두 공개됩니다. 전화번호, 미공개 결과, 개인정보가 없는지 확인한 뒤 올립니다.
