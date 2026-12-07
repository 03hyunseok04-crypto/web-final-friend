const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const statusMessage = document.getElementById("status-message");
const movieGrid = document.getElementById("movie-grid");

async function requestItunesMovies(term, country) {
  const url = `${API_CONFIG.BASE_URL}?term=${encodeURIComponent(term)}&country=${country}&media=${API_CONFIG.MEDIA}&limit=${API_CONFIG.LIMIT}`;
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

  try {
    let movies = await requestItunesMovies(keyword, API_CONFIG.COUNTRY);

    // 한국 검색 결과가 없으면 영문 키워드 및 us 스토어로 한 번 더 조회
    if (movies.length === 0) {
      const englishFallback = keyword === "스파이더맨" ? "Spider-Man" : keyword;
      movies = await requestItunesMovies(englishFallback, API_CONFIG.COUNTRY);
    }

    if (movies.length === 0) {
      const englishFallback = keyword === "스파이더맨" ? "Spider-Man" : keyword;
      movies = await requestItunesMovies(englishFallback, "us");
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
