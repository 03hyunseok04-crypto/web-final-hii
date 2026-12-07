# 페이지 이름

- 한 줄 소개 : 영화 ost를 itunes와 유튜브에처 찾아볼 수 있는 사이트
- 만든 사람 : 장성민(faraaaway)

## 쓰는 API

| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
| YouTube Data API | Google | https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=5&q=interstellar%20soundtrack&key=KEY | YOUTUBE_KEY | Google Cloud Console, 승인 즉시 |
| iTunes Search API | Apple | https://itunes.apple.com/search?term=soundtrack&media=music&entity=song&limit=10 | (키 없음) | (API 키 없어도 됨) |


## Last.fm에서 변경한 이유

https://www.coryd.dev/posts/2026/what-to-do-now-that-lastfm-is-going-to-charge-for-api-access
Last.fm의 api가 12월부터 유료로 변경됨, img폴더에 관련 콘솔 사진 있음

## 가져가는 법(받는 사람이 할 일)

1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "만든사람아이디", name: "페이지 이름" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.
4. <a href="pages/faraaaway/index.html?q= + 원제"> 로 URL 파라미터인 "q"에 제목을 지정해 링크를 타면 자동으로 검색이 가능합니다.

## 출처

- (API 제공기관, 이용 조건, 이미지 출처)
