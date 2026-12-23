let currentLang = "zh";
let currentHighlightedId = null;
let activeSuggestionIndex = -1;
let currentMatches = [];
const markersMap = {};

// 初始化地图（使用日本国土地理院免费淡色底图）
const map = L.map("map").setView([35.68, 139.72], 10);

L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png", {
  attribution:
    "<a href='https://maps.gsi.go.jp/development/ichiran.html' target='_blank'>国土地理院</a>",
  minZoom: 5,
  maxZoom: 18
}).addTo(map);

// DOM 元素
const titleEl = document.getElementById("site-title");
const searchLabelEl = document.getElementById("search-label");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const suggestionsList = document.getElementById("search-suggestions");
const spotListEl = document.getElementById("spot-list");
const etiquetteTitleEl = document.getElementById("etiquette-title");
const etiquetteListEl = document.getElementById("etiquette-list");
const langBtns = document.querySelectorAll(".lang-btn");

// 生成地图标注与弹窗
function renderMarkers() {
  SPOTS.forEach((spot) => {
    const popupHtml = `
      <strong>${spot.name[currentLang]}</strong><br/>
      <span style="color:#0369a1;font-size:12px;">${spot.anime[currentLang]}</span><br/>
      <p style="margin:4px 0;">${spot.desc[currentLang]}</p>
      <small style="color:#555;">${UI_TEXT[currentLang].accessPrefix}${spot.access[currentLang]}</small>
    `;

    if (markersMap[spot.id]) {
      markersMap[spot.id].setPopupContent(popupHtml);
    } else {
      const marker = L.marker([spot.lat, spot.lng]).addTo(map);
      marker.bindPopup(popupHtml);
      marker.on("click", () => highlightCard(spot.id, true));
      markersMap[spot.id] = marker;
    }
  });
}

// 渲染左侧全部圣地词条
function renderSpotList() {
  spotListEl.innerHTML = "";
  SPOTS.forEach((spot) => {
    const card = document.createElement("article");
    card.className = "spot-card";
    card.dataset.id = spot.id;
    if (spot.id === currentHighlightedId) {
      card.classList.add("highlighted");
    }

    card.innerHTML = `
      <div class="spot-card-header">
        <h3>${spot.name[currentLang]}</h3>
        <span class="anime-badge">${spot.anime[currentLang]}</span>
      </div>
      <p class="spot-desc">${spot.desc[currentLang]}</p>
      <p class="spot-access">${UI_TEXT[currentLang].accessPrefix}${spot.access[currentLang]}</p>
    `;

    card.addEventListener("click", () => jumpToSpot(spot.id));
    spotListEl.appendChild(card);
  });
}

// 仅高亮并滚动左侧词条卡片
function highlightCard(spotId, shouldScroll = true) {
  currentHighlightedId = spotId;
  document.querySelectorAll(".spot-card").forEach((card) => {
    const isTarget = card.dataset.id === spotId;
    card.classList.toggle("highlighted", isTarget);
    if (isTarget && shouldScroll) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

// 跳转到指定词条：高亮滚动卡片 + 地图飞到坐标并打开弹窗
function jumpToSpot(spotId) {
  const spot = SPOTS.find((s) => s.id === spotId);
  if (!spot) return;

  highlightCard(spotId, true);
  map.flyTo([spot.lat, spot.lng], 15, { duration: 1.0 });

  const marker = markersMap[spotId];
  if (marker) {
    marker.openPopup();
  }
}

// 多语言模糊匹配（中/日/英地点名、作品名、交通信息均可搜到）
function searchSpots(keyword) {
  const q = keyword.trim().toLowerCase();
  if (!q) return [];

  return SPOTS.filter((spot) => {
    const fields = [
      spot.name.zh,
      spot.name.ja,
      spot.name.en,
      spot.anime.zh,
      spot.anime.ja,
      spot.anime.en,
      spot.access.zh,
      spot.access.ja,
      spot.access.en
    ];
    return fields.some((text) => text.toLowerCase().includes(q));
  });
}

// 渲染联想下拉框
function renderSuggestions(matches) {
  currentMatches = matches;
  activeSuggestionIndex = -1;
  suggestionsList.innerHTML = "";

  if (!searchInput.value.trim()) {
    suggestionsList.hidden = true;
    return;
  }

  if (matches.length === 0) {
    const li = document.createElement("li");
    li.className = "suggestion-empty";
    li.textContent = UI_TEXT[currentLang].noResult;
    suggestionsList.appendChild(li);
    suggestionsList.hidden = false;
    return;
  }

  matches.forEach((spot, index) => {
    const li = document.createElement("li");
    li.className = "suggestion-item";
    li.innerHTML = `
      <span>${spot.name[currentLang]}</span>
      <span class="suggestion-anime">${spot.anime[currentLang]}</span>
    `;
    li.addEventListener("mousedown", (e) => {
      e.preventDefault();
      selectSuggestion(spot);
    });
    li.addEventListener("mouseenter", () => {
      activeSuggestionIndex = index;
      updateActiveSuggestion();
    });
    suggestionsList.appendChild(li);
  });

  suggestionsList.hidden = false;
}

function updateActiveSuggestion() {
  const items = suggestionsList.querySelectorAll(".suggestion-item");
  items.forEach((item, idx) => {
    item.classList.toggle("active", idx === activeSuggestionIndex);
  });
}

function selectSuggestion(spot) {
  searchInput.value = spot.name[currentLang];
  clearSearchBtn.style.display = "block";
  suggestionsList.hidden = true;
  jumpToSpot(spot.id);
}

// 输入框事件监听
searchInput.addEventListener("input", () => {
  const val = searchInput.value;
  clearSearchBtn.style.display = val ? "block" : "none";
  renderSuggestions(searchSpots(val));
});

searchInput.addEventListener("focus", () => {
  if (searchInput.value.trim()) {
    renderSuggestions(searchSpots(searchInput.value));
  }
});

// 支持键盘上下方向键选词、回车直接跳转、Esc 关闭
searchInput.addEventListener("keydown", (e) => {
  if (suggestionsList.hidden || currentMatches.length === 0) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex + 1) % currentMatches.length;
    updateActiveSuggestion();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeSuggestionIndex =
      (activeSuggestionIndex - 1 + currentMatches.length) % currentMatches.length;
    updateActiveSuggestion();
  } else if (e.key === "Enter") {
    e.preventDefault();
    const target =
      activeSuggestionIndex >= 0
        ? currentMatches[activeSuggestionIndex]
        : currentMatches[0];
    selectSuggestion(target);
  } else if (e.key === "Escape") {
    suggestionsList.hidden = true;
  }
});

// 点击清除按钮
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearSearchBtn.style.display = "none";
  suggestionsList.hidden = true;
  searchInput.focus();
});

// 点击页面其他位置收起联想框
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    suggestionsList.hidden = true;
  }
});

// 更新语言界面
function updateLanguage(lang) {
  currentLang = lang;
  const ui = UI_TEXT[lang];

  titleEl.textContent = ui.title;
  searchLabelEl.textContent = ui.searchLabel;
  searchInput.placeholder = ui.searchPlaceholder;
  etiquetteTitleEl.textContent = ui.etiquetteTitle;

  etiquetteListEl.innerHTML = "";
  ui.etiquetteItems.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    etiquetteListEl.appendChild(li);
  });

  langBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderSpotList();
  renderMarkers();

  if (searchInput.value.trim() && !suggestionsList.hidden) {
    renderSuggestions(searchSpots(searchInput.value));
  }
}

langBtns.forEach((btn) => {
  btn.addEventListener("click", () => updateLanguage(btn.dataset.lang));
});

// 初始化页面
updateLanguage("zh");
