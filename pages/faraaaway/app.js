/* 페이지: 플러스원(pages/faraaaway/index.html)   만든 사람: 장성민(faraaaway)
   맡은 기능: 플러스원 페이지(YouTube Data API(YOUTUBE_KEY), iTunes Search(키 없음))
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 없음 / 있으면 내 사이트 README.md의 생성형 AI 사용 내역에 */
function unescapeHTML(s) {
  return String(s)
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}
// app.js : 키가 필요한 API를 불러와 결과 칸에 넣기(4단계). 주석을 따라 여러분이 채웁니다
async function loadVideos(title) {
  const resultVideo = document.getElementById("result-video");

  const key = getKey("YOUTUBE_KEY"); // 내 폴더 keys.js의 키(내 API의 키 이름으로 바꿈. 대문자와 밑줄, _KEY로 끝냄)
  if (key === "") {
    setState(
      resultVideo,
      "error",
      "이 폴더의 keys.js에 YOUTUBE_KEY가 없습니다",
    );
    return;
  }
  setState(resultVideo, "loading", "불러오는 중입니다.");
  try {
    // 1. 주소 조립: 키는 위의 key를 넣고(공공데이터포털은 Encoding 키 그대로), 입력값은 encodeURIComponent로 감쌉니다.
    //    예(공공데이터포털 TourAPI 대전 관광지, 요청 값은 활용가이드 최신판에서 확인):
    //    const url = "https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=" + key +
    //      "&MobileOS=ETC&MobileApp=Web&_type=json&numOfRows=10&pageNo=1&areaCode=3";
    // 2. 불러오기: const data = await fetchJSON(url);  (XML만 주는 API는 fetchXML(url, "item"))
    // 3. 응답 경로 찾기: console.log(data)로 펼쳐 보며 화면에 쓸 값의 경로를 찾습니다(예: data.response.body.items.item).
    // 4. 화면에 넣기: setState(result, "done", "") 뒤 값을 result에 넣습니다(HTML로 넣을 때는 escapeHTML).
    //    0건이면 setState(result, "empty", "찾은 결과가 없습니다.")

    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=5&q=${encodeURIComponent(title + " soundtrack")}&key=${key}`;
    const data = await fetchJSON(url);
    const items = data.items;
    console.log(data);

    if (items.length <= 0) {
      setState(resultVideo, "empty", "검색된 영상이 0건입니다");
      resultVideo.innerHTML = "";
      return;
    }
    setState(resultVideo, "done", "");

    resultVideo.innerHTML =
      "<div class='list'>" +
      items
        .map(
          (item) =>
            `<a class="video" href=${escapeHTML("https://www.youtube.com/watch?v=" + item.id.videoId)} target="_blank">
                <img src=${escapeHTML(item.snippet.thumbnails.medium.url)} alt=${escapeHTML(item.snippet.title.replaceAll(" ", "_"))}>
                <div class="video-info">    
                  <h3>${escapeHTML(unescapeHTML(item.snippet.title))}</h3>
                  <p>	${escapeHTML(unescapeHTML(item.snippet.channelTitle))}</p>
                </div>
\            </a>`,
        )
        .join(" ") +
      "</div>";
  } catch (err) {
    setState(resultVideo, "error", "불러오지 못했습니다(" + err.message + ")");
  }
}
async function loadSongs(title) {
  const resultItunes = document.getElementById("result-itunes");

  setState(resultItunes, "loading", "불러오는 중입니다.");
  try {
    // 1. 주소 조립: 키는 위의 key를 넣고(공공데이터포털은 Encoding 키 그대로), 입력값은 encodeURIComponent로 감쌉니다.
    //    예(공공데이터포털 TourAPI 대전 관광지, 요청 값은 활용가이드 최신판에서 확인):
    //    const url = "https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=" + key +
    //      "&MobileOS=ETC&MobileApp=Web&_type=json&numOfRows=10&pageNo=1&areaCode=3";
    // 2. 불러오기: const data = await fetchJSON(url);  (XML만 주는 API는 fetchXML(url, "item"))
    // 3. 응답 경로 찾기: console.log(data)로 펼쳐 보며 화면에 쓸 값의 경로를 찾습니다(예: data.response.body.items.item).
    // 4. 화면에 넣기: setState(result, "done", "") 뒤 값을 result에 넣습니다(HTML로 넣을 때는 escapeHTML).
    //    0건이면 setState(result, "empty", "찾은 결과가 없습니다.")

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(title + " soundtrack")}&media=music&entity=song&limit=10`;
    const data = await fetchJSON(url);
    const items = data.results;
    if (data.results.length <= 0) {
      setState(resultItunes, "empty", "검색된 ost 가 0건입니다");
      resultItunes.innerHTML = "";
      return;
    }

    setState(resultItunes, "done", "");

    resultItunes.innerHTML =
      "<ul>" +
      items
        .map(
          (track) =>
            `
            <li class="track">
              <img class="ost-img" src=${escapeHTML(track.artworkUrl100)}>
              <div class="track-info">
                <strong>${escapeHTML(track.trackName)}</strong>
                <p>${escapeHTML(track.artistName)}</p>
              </div>
              <span>${
                track.previewUrl
                  ? ` <div>
                        <audio controls src=${escapeHTML(track.previewUrl)}></audio>
                      </div>`
                  : `<p>미리듣기 없음</p>`
              }</span>
            </li>
            `,
        )
        .join(" ") +
      "</ul>";
  } catch (err) {
    setState(resultItunes, "error", "불러오지 못했습니다(" + err.message + ")");
  }
}

//검색창에 아무것도 없을 경우
async function loadEmpty() {
  const resultItunes = document.getElementById("result-itunes");
  const resultVideo = document.getElementById("result-video");

  resultVideo.innerHTML = "";
  resultItunes.innerHTML = "";
  setState(resultVideo, "empty", "검색어를 입력해주세요");
}

async function searchVedioAndSongs(title) {
  loadVideos(title);
  loadSongs(title);
}
// 검색창 Enter : 검색어로 다시 부르기(비우면 암것도 안뜸)
document.getElementById("q").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const keyword = e.target.value.trim();
  if (keyword === "") {
    loadEmpty();
  } else {
    searchVedioAndSongs(keyword);
  }
});

// 검색창 찾기 버튼 검색
document.getElementById("ost-search").addEventListener("click", (e) => {
  const keyword = document.getElementById("q").value.trim();
  if (keyword === "") {
    loadEmpty();
  } else {
    searchVedioAndSongs(keyword);
  }
});

const keyword = getParam("q");
if (keyword) searchVedioAndSongs(keyword);
else loadEmpty();
