# 스파이더맨 시네마 보드
- 한 줄 소개 : 스파이더맨 시리즈와 현재 상영 중 영화를 함께 고르고 살펴볼 수 있는 대학 동기·친구용 영화 보드
- 만든 사람 : 김태완(ktw6678)
- 사이트 주소 : https://ktw6678.github.io/web-final/index.html
- 저장소 주소 : https://github.com/ktw6678/web-final
- Velog 글 : https://velog.io/@ktw6678/
- 키 관리 : 키는 keys.js 및 pages/ktw6678/keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 현재 상영 중 및 검색 영화 카드 목록, 정렬, 찜 기능 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | 어제 일별 박스오피스 순위와 TMDB 매칭 포스터 |
| 상세 | detail.html, detail.js, detail.css | 선택한 영화의 장르, 상영시간, 태그라인, 줄거리 |
| 플러스원 | pages/ktw6678/index.html, app.js, style.css, keys.js | 영화 제목 검색 및 포스터·평점·개봉일·줄거리·상세 링크 카드 탐색 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB (The Movie Database) | https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | https://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD | KOBIS_KEY | 박스오피스 |
| TMDB | TMDB (The Movie Database) | https://api.themoviedb.org/3/search/movie?api_key=KEY&query=QUERY&language=ko-KR | TMDB_KEY | 플러스원 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | 보드(index.html) 접속 시 TMDB 현재 상영 중 영화 목록 표시 확인 |
| 2 요청을 바꾸는 검색 | 완성 | 검색창에 영화 제목 입력 후 Enter 키로 검색 결과 전환 |
| 3 정렬 2가지 | 완성 | 정렬 선택 상자에서 평점순·최신 개봉순·제목 가나다순 변경 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 영화 카드 클릭 후 상세 페이지에서 장르·상영시간·태그라인·줄거리 확인 |
| 5 찜과 찜 모두 지우기 | 완성 | 카드 ♥ 버튼으로 찜 토글 및 상단 찜 모두 지우기 버튼 동작 확인 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 박스오피스 페이지 이동 후 어제 순위 및 TMDB 포스터 매칭 확인 |
| 플러스원 페이지(키가 필요한 API) | 완성 | pages/ktw6678/index.html 접속 시 기본 스파이더맨 목록 표시 및 검색어 입력 시 TMDB 영화 카드 갱신 확인 |
| 도전 과제(했다면 이름) | 없음 | |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| | |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| | | |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
  1. 
  2. 
  3. 
- 고친 것 1개 : iTunes 검색 API에서 검색 결과가 비거나 `API_CONFIG` 참조 오류가 나던 문제를 정리하고, TMDB 검색 API 및 `pages/ktw6678/keys.js` 연동 구조로 통일해 영화 카드와 줄거리가 정상 출력되도록 수정함.

## 생성형 AI 사용 내역 (없으면 "없음")
작성 및 board.js·boxoffice.js·config.js·keys.js·pages/ktw6678/ 코드 정리 및 오류 수정, 채택 여부: 검토 후 반영
