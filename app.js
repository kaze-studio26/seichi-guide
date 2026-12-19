let currentLang = "zh";
let currentAnime = "all";

// 1. 初始化地图（默认定位在关东地区）
const map = L.map("map").setView([35.5, 139.6], 9);

// 使用日本国土地理院官方免费淡色地图（免 API Key、加载稳定）
L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png", {
  attribution: "<a href='https://maps.gsi.go.jp/development/ichiran.html' target='_blank'>国土地理院</a>",
  minZoom: 5,
  maxZoom: 18
}).addTo(map);

// 用来统一管理地图上的图钉，方便筛选时清空重画
const markersLayer = L.layerGroup().addTo(map);

// 2. 渲染整个页面的主函数
function render() {
  const dict = I18N[currentLang];

  // 更新界面固定文案
  document.getElementById("site-title").textContent = dict.siteTitle;
  document.getElementById("filter-label").textContent = dict.filterLabel;
  document.getElementById("opt-all").textContent = dict.optAll;
  document.getElementById("manners-title").textContent = dict.mannersTitle;

  // 更新礼仪列表
  const mannersEl = document.getElementById("manners-list");
  mannersEl.innerHTML = dict.manners.map((item) => `<li>${item}</li>`).join("");

  // 更新语言按钮高亮状态
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  // 按所选作品过滤地点
  const filteredSpots =
    currentAnime === "all"
      ? SPOTS
      : SPOTS.filter((spot) => spot.anime === currentAnime);

  // 清空旧列表和旧地图标记
  const listEl = document.getElementById("spot-list");
  listEl.innerHTML = "";
  markersLayer.clearLayers();

  // 重新生成左侧卡片 + 右侧地图图钉
  filteredSpots.forEach((spot) => {
    const name = spot.name[currentLang];
    const scene = spot.scene[currentLang];
    const access = spot.access[currentLang];

    // 添加地图图钉和点击弹窗
    const marker = L.marker([spot.lat, spot.lng]).addTo(markersLayer);
    marker.bindPopup(`<b>${name}</b><br>${scene}<br><small>${access}</small>`);

    // 生成左侧地点卡片
    const card = document.createElement("div");
    card.className = "spot-card";
    card.innerHTML = `
      <h3>${name}</h3>
      <p>${scene}</p>
      <p><small>${access}</small></p>
    `;

    // 点击卡片时，地图平滑移动到该地点并弹出说明
    card.addEventListener("click", () => {
      map.flyTo([spot.lat, spot.lng], 15);
      marker.openPopup();
    });

    listEl.appendChild(card);
  });
}

// 3. 绑定按钮和下拉框的点击事件
document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    render();
  });
});

document.getElementById("anime-filter").addEventListener("change", (e) => {
  currentAnime = e.target.value;
  render();
});

// 页面打开时先渲染一次
render();
