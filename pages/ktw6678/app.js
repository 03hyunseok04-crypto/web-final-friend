const ENDPOINT = "";

const searchInput = document.getElementById("searchInput");
const loadBtn = document.getElementById("loadBtn");
const statusEl = document.getElementById("status");
const resultList = document.getElementById("resultList");

async function fetchPlusOne(query = "") {
  if (!PLUSONE_KEYS.API_KEY || !ENDPOINT) {
    statusEl.textContent = "pages/ktw6678/keys.js의 API_KEY와 app.js의 ENDPOINT를 먼저 설정해 주세요.";
    return;
  }

  statusEl.textContent = "데이터를 불러오는 중입니다...";
  resultList.innerHTML = "";

  try {
    const url = `${ENDPOINT}?key=${encodeURIComponent(PLUSONE_KEYS.API_KEY)}&q=${encodeURIComponent(query)}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("HTTP " + res.status);
    }
    const data = await res.json();
    const list = Array.isArray(data.results) ? data.results : [];
    renderItems(list);
    statusEl.textContent = `총 ${list.length}건을 불러왔습니다.`;
  } catch (err) {
    statusEl.textContent = "불러오기에 실패했습니다: " + err.message;
  }
}

function renderItems(list) {
  resultList.innerHTML = "";
  if (list.length === 0) {
    statusEl.textContent = "표시할 데이터가 없습니다.";
    return;
  }

  for (const item of list) {
    const card = document.createElement("article");
    card.className = "item-card";
    const title = item.title || item.name || "제목 없음";
    const desc = item.description || item.overview || "설명이 없습니다.";
    card.innerHTML = `
      <h3>${title}</h3>
      <p>${desc}</p>
    `;
    resultList.appendChild(card);
  }
}

loadBtn.addEventListener("click", () => {
  fetchPlusOne(searchInput.value.trim());
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    fetchPlusOne(searchInput.value.trim());
  }
});