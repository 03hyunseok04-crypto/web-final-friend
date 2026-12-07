/* 페이지: 박스오피스(boxoffice.html)   만든 사람: 김태완(ktw6678)
   맡은 기능: 필수 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 없음 / 있으면 README.md의 생성형 AI 사용 내역에 */

// boxoffice.js : KOBIS 어제 박스오피스 불러오기
async function loadBoxOffice() {
  const list = document.getElementById("boxoffice");
  setState(list, "loading", "어제 박스오피스를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(kobisUrl("boxoffice/searchDailyBoxOfficeList", { targetDt: yesterday() }));
    setState(list, "done", "");
    renderBoxOffice(data.boxOfficeResult.dailyBoxOfficeList);
  } catch (err) {
    setState(list, "error", "박스오피스를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadBoxOffice();

// renderBoxOffice : KOBIS 박스오피스 배열 ⇒ 순위 목록을 그림(반환값 없음)
function renderBoxOffice(movies) {
  const list = document.getElementById("boxoffice");
  let html = "";
  for (const m of movies) {
    html += `
      <li class="bo-item">
        <span class="bo-rank">${escapeHTML(m.rank)}</span>
        <div class="bo-poster"><div class="poster-fallback">${escapeHTML(m.movieNm[0])}</div></div>
        <div class="bo-info">
          <h2>${escapeHTML(m.movieNm)}</h2>
          <p>개봉 ${escapeHTML(m.openDt.trim() || "정보 없음")}</p>
          <p>누적 관객 ${formatNumber(m.audiAcc)}명(어제 ${formatNumber(m.audiCnt)}명)</p>
          <p class="bo-change">순위 변동 ${changeText(m)}</p>
        </div>
      </li>`;
  }
  list.innerHTML = html;
  if (movies.length === 0) {
    setState(list, "empty", "어제 박스오피스 자료가 없습니다.");
    return;
  }
  matchPosters(movies);
}

// formatNumber : 숫자(글자도 됨) ⇒ 천 단위 쉼표 글자
function formatNumber(n) {
  return Number(n).toLocaleString("ko-KR");
}

// changeText : 박스오피스 영화 한 편 ⇒ 순위 변동 글자(NEW, ▲, ▼, -)
function changeText(m) {
  if (m.rankOldAndNew === "NEW") {
    return "NEW";
  }
  const n = Number(m.rankInten);
  if (n > 0) {
    return "▲ " + n;
  }
  if (n < 0) {
    return "▼ " + (-n);
  }
  return "-";
}

// findPoster : 박스오피스 영화 한 편 ⇒ TMDB 포스터 경로(못 찾으면 null)
async function findPoster(m) {
  try {
    const data = await fetchJSON(tmdbUrl("search/movie", { query: m.movieNm }));
    const kYear = (m.openDt || "").trim().slice(0, 4);
    for (const r of data.results) {
      const date = r.release_date || "";
      if (!kYear || date.slice(0, 4) === kYear) {
        if (r.poster_path) {
          return r.poster_path;
        }
      }
    }
    return null;
  } catch (err) {
    return null;
  }
}

// matchPosters : 박스오피스 영화 배열 ⇒ 영화마다 TMDB 포스터를 찾아 .bo-poster 안에 넣음(반환값 없음)
async function matchPosters(movies) {
  const boxes = document.querySelectorAll(".bo-poster");
  for (let i = 0; i < movies.length; i++) {
    const path = await findPoster(movies[i]);
    if (path !== null) {
      boxes[i].innerHTML = `<img class="poster" src="${posterUrl(path, "w342")}" alt="${escapeHTML(movies[i].movieNm)} 포스터">`;
    }
  }
}
