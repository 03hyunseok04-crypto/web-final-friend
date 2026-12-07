const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const statusMessage = document.getElementById("status-message");
const movieGrid = document.getElementById("movie-grid");

const KEYWORD_MAP = {
  "스파이더맨": "Spider-Man",
  "아이언맨": "Iron Man",
  "어벤져스": "Avengers",
  "배트맨": "Batman",
  "베놈": "Venom"
};

async function fetchMovies(keyword) {
  statusMessage.textContent = `"${keyword}" 검색 결과를 불러오는 중입니다...`;
  movieGrid.innerHTML = "";

  const query = KEYWORD_MAP[keyword] || keyword;
  const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("네트워크 응답 오류");
    }

    const list = await response.json();
    if (!Array.isArray(list) || list.length === 0) {
      statusMessage.textContent = `"${keyword}"에 대한 검색 결과가 없습니다.`;
      return;
    }

    statusMessage.textContent = `총 ${list.length}개의 작품을 찾았습니다.`;
    renderShows(list);
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "데이터를 불러오는 중 오류가 발생했습니다.";
  }
}

function renderShows(list) {
  movieGrid.innerHTML = list
    .map((item) => {
      const show = item.show || {};
      const poster = show.image?.medium || show.image?.original || "";
      const title = show.name || "제목 없음";
      const year = show.premiered || "연도 미상";
      const genre = (show.genres && show.genres[0]) || "Action";
      const summary = show.summary
        ? show.summary.replace(/<[^>]*>/g, "")
        : "줄거리 정보가 없습니다.";
      const link = show.url || "#";

      return `
        <article class="movie-card">
          <img src="${poster}" alt="${title}" class="poster" />
          <div class="card-body">
            <span class="genre-badge">${genre}</span>
            <h2 class="movie-title">${title}</h2>
            <p class="meta">공개: ${year}</p>
            <p class="desc">${summary}</p>
            <a href="${link}" target="_blank" rel="noopener noreferrer" class="detail-link">
              상세 정보 보기
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const keyword = searchInput.value.trim();
  if (keyword) {
    fetchMovies(keyword);
  }
});

window.addEventListener("DOMContentLoaded", () => {
  fetchMovies("스파이더맨");
});
