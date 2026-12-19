// 1. 界面固定文字的三语词典
const I18N = {
  ja: {
    siteTitle: "アニメ聖地巡礼ガイド",
    filterLabel: "作品で絞り込む：",
    optAll: "すべての作品",
    mannersTitle: "巡礼マナー（必ずお守りください）",
    manners: [
      "住宅地では静かに行動し、住民の方のプライバシーを侵害しないこと。",
      "道路の真ん中で立ち止まって撮影せず、交通の妨げにならないこと。",
      "ゴミは必ず持ち帰り、地域のルールを守ること。"
    ]
  },
  zh: {
    siteTitle: "动漫圣地巡礼指南",
    filterLabel: "按作品筛选：",
    optAll: "全部作品",
    mannersTitle: "巡礼礼仪指南（请务必遵守）",
    manners: [
      "在居民区请保持安静，切勿拍摄住户隐私或闯入私人领地。",
      "请勿在马路中央或道口停留拍照，避免妨碍交通。",
      "请随身带走垃圾，遵守当地设施的拍摄规定。"
    ]
  },
  en: {
    siteTitle: "Anime Pilgrimage Guide",
    filterLabel: "Filter by Anime:",
    optAll: "All Works",
    mannersTitle: "Pilgrimage Etiquette",
    manners: [
      "Keep quiet in residential areas and never photograph private homes.",
      "Do not stand on roads or railway crossings to take photos.",
      "Take your trash home and follow local signage."
    ]
  }
};

// 2. 圣地地点数据（后续把你们实地拍的照片路径和坐标填在这里）
const SPOTS = [
  {
    id: 1,
    anime: "yourname",
    lat: 35.6852,
    lng: 139.7226,
    name: {
      ja: "須賀神社 男坂の階段",
      zh: "须贺神社 阶梯",
      en: "Suga Shrine Stairs"
    },
    scene: {
      ja: "ラストシーンで瀧と三葉がすれ違う有名な階段。",
      zh: "电影结尾泷与三叶重逢回眸的经典阶梯场景。",
      en: "The iconic red-handrail stairs from the ending scene."
    },
    access: {
      ja: "アクセス：東京メトロ四谷三丁目駅から徒歩約7分",
      zh: "交通：东京地铁四谷三丁目站步行约 7 分钟",
      en: "Access: 7-min walk from Yotsuya-Sanchome Station"
    }
  },
  {
    id: 2,
    anime: "slamdunk",
    lat: 35.3067,
    lng: 139.5005,
    name: {
      ja: "鎌倉高校前 踏切",
      zh: "镰仓高校前 平交道口",
      en: "Kamakurakoko-mae Crossing"
    },
    scene: {
      ja: "オープニングで江ノ電が通過する海辺の踏切。",
      zh: "动画片头曲中江之电驶过的海边道口。",
      en: "The famous seaside railway crossing from the OP."
    },
    access: {
      ja: "アクセス：江ノ島電鉄 鎌倉高校前駅から徒歩約2分",
      zh: "交通：江之岛电铁镰仓高校前站步行约 2 分钟",
      en: "Access: 2-min walk from Kamakurakoko-mae Station"
    }
  }
];