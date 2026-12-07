const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const statusMessage = document.getElementById("status-message");
const movieGrid = document.getElementById("movie-grid");

const BASE_URL = "https://itunes.apple.com/search";
const LIMIT = 20;

const KEYWORD_MAP = {
  "스파이더맨": "Spider-Man",
  "아이언맨": "Iron Man",
  "어벤져스": "Avengers",
  "배트맨": "Batman",
  "베놈": "Venom"
};

async function requestItunesMovies(term, country) {
  const url = `${BASE_URL}?term=${encodeURIComponent(term)}&country=${country}&media=movie&limit=${LIMIT}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("네트워크 응답 오류");
  }
  const data = await response.json();
  return data.results || [];
}

async function fetchMovies(keyword) {
  statusMessage.textContent = `"${keyword}" 영화 정보를 불러오는 중입니다...`;
  movieGrid.innerHTML = "";

  const mappedTerm = KEYWORD_MAP[keyword] || keyword;

  try {
    let movies = await requestItunesMovies(mappedTerm, "us");

    if (movies.length === 0 && mappedTerm !== keyword) {
      movies = await requestItunesMovies(keyword, "us");
    }

    if (movies.length === 0) {
      movies = await requestItunesMovies(mappedTerm, "kr");
    }

    if (movies.length === 0) {
      statusMessage.textContent = `"${keyword}"에 대한 검색 결과가 없습니다.`;
      return;
    }

    statusMessage.textContent = `총 ${movies.length}편의 영화를 찾았습니다.`;
    renderMovies(movies);
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "영화 데이터를 불러오는 중 오류가 발생했습니다.";
  }
}

function renderMovies(movies) {
  movieGrid.innerHTML = movies
    .map((movie) => {
      const highResPoster = movie.artworkUrl100
        ? movie.artworkUrl100.replace("100x100bb", "400x400bb")
        : "";
      const releaseYear = movie.releaseDate ? movie.releaseDate.slice(0, 10) : "개봉일 미상";
      const director = movie.artistName || "감독 정보 없음";
      const genre = movie.primaryGenreName || "장르 미상";
      const description = movie.longDescription || movie.shortDescription || "줄거리 정보가 없습니다.";
      const link = movie.trackViewUrl || "#";

      return `
        <article class="movie-card">
          <img src="${highResPoster}" alt="${movie.trackName}" class="poster" />
          <div class="card-body">
            <span class="genre-badge">${genre}</span>
            <h2 class="movie-title">${movie.trackName}</h2>
            <p class="meta">감독: ${director} · 개봉: ${releaseYear}</p>
            <p class="desc">${description}</p>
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
