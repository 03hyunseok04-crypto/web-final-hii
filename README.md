# 사이트 이름
<!-- TODO README: 맨 위 제목(사이트 이름), 아래 목록과 표를 내 사이트에 맞게 채우기 -->
- 한 줄 소개 : (무엇을, 누구에게)
- 만든 사람 : 레탄하이(Lehai26)
- 사이트 주소 : https://lehai26.github.io/web-final/
- 저장소 주소 :https://github.com/Lehai26/web-final
- Velog 글 : https://velog.io/@내아이디/...
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | TMDB 상영 중 영화 20편(포스터, 평점), 검색, 정렬, 찜|
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | |
| 상세 | detail.html, detail.js, detail.css | |
| 플러스원 | pages/내아이디/ | |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB(The Movie Database)|(https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR&region=KR)| TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 |https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD | KOBIS_KEY | 박스오피스 |
| 한국관광공사_국문 관광정보 서비스_GW |공공데이터포털 |https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=KEY&MobileOS=ETC&MobileApp=webfinal&_type=json&contentTypeId=39&lDongRegnCd=30&numOfRows=10&pageNo=1&arrange=Q |DATA_GO_KR_KEY| 플러스원 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 |완성 | 상영 중 영화 20편이 포스터, 평점과 함께 나옴|
| 2 요청을 바꾸는 검색 |완성 | |
| 3 정렬 2가지 |완성 | 정렬 상자에서 평점순, 최신 개봉순, 제목 가나다순 선택하면 순서가 바뀜|
| 4 상세 두 번째 호출(목록에 없던 정보 2개) |완성 | |
| 5 찜과 찜 모두 지우기 |완성 | ♥ 클릭하면 색이 바뀌고 찜 개수가 올라가고, 새로고침해도 유지됨. "찜 모두 지우기" 누르면 0편으로 바뀜|
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 |완성 | |
| 플러스원 페이지(키가 필요한 API) | | |
| 도전 과제(했다면 이름) | | |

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
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")
- 날짜, 질문 요지, 답변 요약, 채택 여부, 관련 파일 :
