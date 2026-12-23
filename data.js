const UI_TEXT = {
  zh: {
    title: "动漫圣地巡礼指南",
    searchLabel: "搜索圣地或作品：",
    searchPlaceholder: "输入地点或动漫名（如：神社、镰仓、你的名字、孤独摇滚）...",
    noResult: "未找到匹配的圣地",
    accessPrefix: "交通：",
    etiquetteTitle: "巡礼礼仪指南（请务必遵守）",
    etiquetteItems: [
      "在居民区请保持安静，切勿拍摄住户隐私或闯入私人领地。",
      "请勿在马路中央或道口停留拍照，避免妨碍交通。",
      "请随身带走垃圾，遵守当地设施的拍摄规定。"
    ]
  },
  ja: {
    title: "アニメ聖地巡礼ガイド",
    searchLabel: "聖地・作品検索：",
    searchPlaceholder: "場所や作品名を入力（例：神社、鎌倉、君の名は、ぼっち）...",
    noResult: "一致する聖地が見つかりません",
    accessPrefix: "アクセス：",
    etiquetteTitle: "巡礼マナーガイド（必ずお守りください）",
    etiquetteItems: [
      "住宅地では静かに行動し、住民のプライバシー撮影や私有地への立ち入りは避けてください。",
      "道路の中央や踏切内での立ち止まり撮影は危険ですのでおやめください。",
      "ゴミは各自で持ち帰り、各施設の撮影ルールに従ってください。"
    ]
  },
  en: {
    title: "Anime Pilgrimage Guide",
    searchLabel: "Search Spot / Anime:",
    searchPlaceholder: "Type a location or anime (e.g., Shrine, Kamakura, Your Name)...",
    noResult: "No matching pilgrimage spots found",
    accessPrefix: "Access: ",
    etiquetteTitle: "Pilgrimage Etiquette (Please Follow)",
    etiquetteItems: [
      "Keep quiet in residential areas and never trespass or photograph private homes.",
      "Do not stop in the middle of roads or railway crossings to take photos.",
      "Take your trash home and follow all local photography rules."
    ]
  }
};

const SPOTS = [
  {
    id: "suga-shrine",
    lat: 35.6851,
    lng: 139.7224,
    anime: { zh: "你的名字。", ja: "君の名は。", en: "Your Name" },
    name: { zh: "须贺神社 阶梯", ja: "須賀神社 階段", en: "Suga Shrine Stairs" },
    desc: {
      zh: "电影结尾泷与三叶重逢回眸的经典阶梯场景。",
      ja: "映画のラストで瀧と三葉がすれ違い振り返る名シーンの階段。",
      en: "The iconic red-handrail staircase where Taki and Mitsuha reunite."
    },
    access: {
      zh: "东京地铁四谷三丁目站步行约 7 分钟",
      ja: "東京メトロ四谷三丁目駅から徒歩約7分",
      en: "7 min walk from Yotsuya-sanchome Station"
    }
  },
  {
    id: "kamakura-kokomae",
    lat: 35.3067,
    lng: 139.5005,
    anime: { zh: "灌篮高手", ja: "SLAM DUNK", en: "Slam Dunk" },
    name: { zh: "镰仓高校前 平交道口", ja: "鎌倉高校前 踏切", en: "Kamakurakokomae Crossing" },
    desc: {
      zh: "动画片头曲中江之电驶过海边道口的经典画面。",
      ja: "OP映像で江ノ電が海沿いの踏切を通過する象徴的なスポット。",
      en: "Famous seaside railway crossing featured in the opening theme."
    },
    access: {
      zh: "江之岛电铁镰仓高校前站步行约 2 分钟",
      ja: "江ノ島電鉄 鎌倉高校前駅から徒歩約2分",
      en: "2 min walk from Kamakurakokomae Station"
    }
  },
  {
    id: "shimokitazawa-shelter",
    lat: 35.6606,
    lng: 139.6695,
    anime: { zh: "孤独摇滚！", ja: "ぼっち・ざ・ろっく！", en: "Bocchi the Rock!" },
    name: { zh: "下北泽 SHELTER（STARRY原型）", ja: "下北沢 SHELTER", en: "Shimokitazawa SHELTER" },
    desc: {
      zh: "剧中结束乐队演出的 Livehouse「STARRY」的真实原型。",
      ja: "作中のライブハウス「STARRY」のモデルとなった実在のライブハウス。",
      en: "The real-life live house that inspired STARRY."
    },
    access: {
      zh: "小田急线・京王井之头线下北泽站步行约 3 分钟",
      ja: "下北沢駅南西口から徒歩約3分",
      en: "3 min walk from Shimokitazawa Station"
    }
  },
  {
    id: "akihabara-radio",
    lat: 35.6980,
    lng: 139.7719,
    anime: { zh: "命运石之门", ja: "STEINS;GATE", en: "Steins;Gate" },
    name: { zh: "秋叶原 无线电会馆", ja: "秋葉原ラジオ会館", en: "Akihabara Radio Kaikan" },
    desc: {
      zh: "故事开篇时间机器坠落并贯穿全剧的核心地标建筑。",
      ja: "物語の冒頭でタイムマシンが激突する重要スポット。",
      en: "Key landmark where the time machine crashes at the start of the story."
    },
    access: {
      zh: "JR 秋叶原站电器街口步行约 1 分钟",
      ja: "JR秋葉原駅 電気街口から徒歩約1分",
      en: "1 min walk from JR Akihabara Station"
    }
  },
  {
    id: "kanda-myojin",
    lat: 35.7020,
    lng: 139.7679,
    anime: { zh: "LoveLive!", ja: "ラブライブ！", en: "Love Live!" },
    name: { zh: "神田明神（明神男坂）", ja: "神田明神（明神男坂）", en: "Kanda Myojin Shrine" },
    desc: {
      zh: "东条希打工的神社，旁边的男坂阶梯是 μ's 成员体能训练的地方。",
      ja: "東條希が巫女を務める神社。隣接する男坂はμ'sの練習場所。",
      en: "Nozomi's workplace shrine and the famous training stairs of μ's."
    },
    access: {
      zh: "JR 御茶之水站或秋叶原站步行约 7 分钟",
      ja: "JR御茶ノ水駅・秋葉原駅から徒歩約7分",
      en: "7 min walk from Ochanomizu or Akihabara Station"
    }
  },
  {
    id: "uji-daikichiyama",
    lat: 34.8926,
    lng: 135.8141,
    anime: { zh: "吹响！上低音号", ja: "響け！ユーフォニアム", en: "Sound! Euphonium" },
    name: { zh: "宇治 大吉山展望台", ja: "宇治 大吉山展望台", en: "Mt. Daikichiyama Observatory" },
    desc: {
      zh: "久美子与丽奈在县祭之夜一起合奏、俯瞰宇治夜景的经典圣地。",
      ja: "久美子と麗奈が県祭りの夜に演奏し、宇治の街を一望した名所。",
      en: "Scenic lookout over Uji where Kumiko and Reina play together at night."
    },
    access: {
      zh: "京阪宇治站步行登山约 25 分钟",
      ja: "京阪宇治駅から徒歩約25分",
      en: "25 min hike from Keihan Uji Station"
    }
  },
  {
    id: "hida-furukawa",
    lat: 36.2367,
    lng: 137.1897,
    anime: { zh: "你的名字。", ja: "君の名は。", en: "Your Name" },
    name: { zh: "飞驒古川站 跨线桥", ja: "飛騨古川駅 跨線橋", en: "Hida-Furukawa Station" },
    desc: {
      zh: "泷前往寻找三叶时下车的车站，天桥俯瞰铁道的角度与动画一致。",
      ja: "瀧が三葉を探して降り立った駅。跨線橋からの眺めが劇中そのまま。",
      en: "The rural station where Taki arrives while searching for Itomori."
    },
    access: {
      zh: "JR 高山本线飞驒古川站直达",
      ja: "JR高山本線 飛騨古川駅すぐ",
      en: "Direct access via JR Takayama Main Line"
    }
  },
  {
    id: "oarai-isosaki",
    lat: 36.3147,
    lng: 140.5877,
    anime: { zh: "少女与战车", ja: "ガールズ&パンツァー", en: "Girls und Panzer" },
    name: { zh: "大洗矶前神社 神矶鸟居", ja: "大洗磯前神社 神磯の鳥居", en: "Oarai Isosaki Shrine" },
    desc: {
      zh: "耸立在太平洋礁石上的海上鸟居，剧场版战车疾驰阶梯的取景地。",
      ja: "太平洋の岩場に立つ鳥居。劇場版で戦車が駆け下りた階段も有名。",
      en: "Oceanfront torii gate and shrine stairs featured in the film."
    },
    access: {
      zh: "鹿岛临海铁道大洗站乘循环巴士约 15 分钟",
      ja: "大洗駅から循環バス「海遊号」で約15分",
      en: "15 min bus ride from Oarai Station"
    }
  },
  {
    id: "chichibu-bridge",
    lat: 36.0170,
    lng: 139.0757,
    anime: { zh: "未闻花名", ja: "あの日見た花の名前を僕達はまだ知らない。", en: "Anohana" },
    name: { zh: "旧秩父桥", ja: "旧秩父橋", en: "Old Chichibu Bridge" },
    desc: {
      zh: "动画主视觉海报与片头曲中超和平 Busters 成员聚集的铁桥。",
      ja: "キービジュアルやOPに登場する超平和バスターズゆかりの橋。",
      en: "Historic bridge featured on the key visual and opening sequence."
    },
    access: {
      zh: "秩父铁道大野原站步行约 15 分钟",
      ja: "秩父鉄道 大野原駅から徒歩約15分",
      en: "15 min walk from Onohara Station"
    }
  },
  {
    id: "toyosato-school",
    lat: 35.2028,
    lng: 136.2323,
    anime: { zh: "轻音少女", ja: "けいおん！", en: "K-On!" },
    name: { zh: "丰乡小学旧校舍", ja: "豊郷小学校旧校舎群", en: "Toyosato Elementary School" },
    desc: {
      zh: "樱丘高中原型建筑，楼梯上的龟兔赛跑雕像与轻音部茶室完美还原。",
      ja: "桜が丘高校のモデル。階段のウサギとカメや部室がそのまま残る。",
      en: "The architectural inspiration for Sakuragaoka High School."
    },
    access: {
      zh: "近江铁道丰乡站步行约 10 分钟",
      ja: "近江鉄道 豊郷駅から徒歩約10分",
      en: "10 min walk from Toyosato Station"
    }
  },
  {
    id: "shibuya-crossing",
    lat: 35.6595,
    lng: 139.7004,
    anime: { zh: "咒术回战", ja: "呪術廻戦", en: "Jujutsu Kaisen" },
    name: { zh: "涩谷站 全向十字路口", ja: "渋谷スクランブル交差点", en: "Shibuya Scramble Crossing" },
    desc: {
      zh: "「涩谷事变」篇的核心舞台，周边道玄坂与地铁站出口高度还原。",
      ja: "「渋谷事変」のメイン舞台となった日本を代表する交差点。",
      en: "The central battleground of the Shibuya Incident arc."
    },
    access: {
      zh: "JR・东京地铁涩谷站八公口出站即达",
      ja: "各線 渋谷駅ハチ公口すぐ",
      en: "Right outside Shibuya Station Hachiko Exit"
    }
  },
  {
    id: "enoshima-street",
    lat: 35.3016,
    lng: 139.4803,
    anime: { zh: "青春猪头少年", ja: "青春ブタ野郎シリーズ", en: "Rascal Does Not Dream" },
    name: { zh: "江之岛 弁财天仲见世通", ja: "江の島 弁財天仲見世通り", en: "Enoshima Nakamise Street" },
    desc: {
      zh: "咲太与麻衣、古贺朋绘多次约会与散步经过的海岛商店街。",
      ja: "咲太たちが何度も訪れる藤沢・江の島の定番デートコース。",
      en: "Lively island shopping street frequently visited by Sakuta and Mai."
    },
    access: {
      zh: "小田急片濑江之岛站步行约 12 分钟",
      ja: "小田急 片瀬江ノ島駅から徒歩約12分",
      en: "12 min walk from Katase-Enoshima Station"
    }
  },
  {
    id: "fushimi-inari",
    lat: 34.9671,
    lng: 135.7727,
    anime: { zh: "狐仙的恋爱入门", ja: "いなり、こんこん、恋いろは。", en: "Inari, Konkon, Koi Iroha" },
    name: { zh: "伏见稻荷大社 千本鸟居", ja: "伏見稲荷大社 千本鳥居", en: "Fushimi Inari Taisha" },
    desc: {
      zh: "故事主角伏见稻荷居住并结缘神明宇迦之御魂神的京都名社。",
      ja: "主人公うか様といなりが出会う、朱色の千本鳥居で有名な神社。",
      en: "Kyoto shrine famous for thousands of vermilion torii gates."
    },
    access: {
      zh: "JR 奈良线稻荷站出站即达",
      ja: "JR奈良線 稲荷駅すぐ",
      en: "Directly outside JR Inari Station"
    }
  },
  {
    id: "asakusa-kaminarimon",
    lat: 35.7111,
    lng: 139.7964,
    anime: { zh: "鬼灭之刃", ja: "鬼滅の刃", en: "Demon Slayer" },
    name: { zh: "浅草 雷门与浅草寺", ja: "浅草 雷門・浅草寺", en: "Asakusa Kaminarimon" },
    desc: {
      zh: "炭治郎首次来到大正时代繁华都市、与鬼舞辻无惨相遇的浅草街区。",
      ja: "炭治郎が初めて都会を訪れ、鬼舞辻無惨と遭遇する浅草の象徴。",
      en: "Iconic Tokyo district where Tanjiro first encounters Muzan."
    },
    access: {
      zh: "东京地铁银座线浅草站步行约 2 分钟",
      ja: "東京メトロ銀座線 浅草駅から徒歩約2分",
      en: "2 min walk from Asakusa Station"
    }
  },
  {
    id: "tokyo-tower",
    lat: 35.6586,
    lng: 139.7454,
    anime: { zh: "名侦探柯南", ja: "名探偵コナン", en: "Detective Conan" },
    name: { zh: "东京塔", ja: "東京タワー", en: "Tokyo Tower" },
    desc: {
      zh: "《漆黑的追踪者》等多部剧场版中频繁登场的高潮决战地标。",
      ja: "『漆黒の追跡者』をはじめ数々の劇場版に登場するランドマーク。",
      en: "Featured in multiple Detective Conan theatrical climax scenes."
    },
    access: {
      zh: "都营大江户线赤羽桥站步行约 5 分钟",
      ja: "都営大江戸線 赤羽橋駅から徒歩約5分",
      en: "5 min walk from Akabanebashi Station"
    }
  },
  {
    id: "washinomiya-shrine",
    lat: 36.0987,
    lng: 139.6561,
    anime: { zh: "幸运星", ja: "らき☆すた", en: "Lucky Star" },
    name: { zh: "鹫宫神社", ja: "鷲宮神社", en: "Washinomiya Shrine" },
    desc: {
      zh: "柊镜与柊司姐妹居住的「鹰宫神社」原型，被誉为圣地巡礼发源地之一。",
      ja: "柊姉妹の実家「鷹宮神社」のモデル。アニメ聖地巡礼の先駆け。",
      en: "Model for the Hiiragi sisters' shrine and a pioneer of anime tourism."
    },
    access: {
      zh: "东武伊势崎线鹫宫站步行约 8 分钟",
      ja: "東武伊勢崎線 鷲宮駅から徒歩約8分",
      en: "8 min walk from Washinomiya Station"
    }
  },
  {
    id: "shinjuku-gyoen",
    lat: 35.6852,
    lng: 139.7100,
    anime: { zh: "言叶之庭", ja: "言の葉の庭", en: "The Garden of Words" },
    name: { zh: "新宿御苑 东屋凉亭", ja: "新宿御苑 あずまや", en: "Shinjuku Gyoen Pavilion" },
    desc: {
      zh: "雨天里秋月孝雄与雪野百香里反复相遇的池畔传统凉亭。",
      ja: "雨の日にタカオとユキノが何度も出会う日本庭園のあずまや。",
      en: "The quiet poolside pavilion where Takao and Yukino meet on rainy mornings."
    },
    access: {
      zh: "东京地铁新宿御苑前站步行约 5 分钟",
      ja: "東京メトロ 新宿御苑前駅から徒歩約5分",
      en: "5 min walk from Shinjuku-gyoemmae Station"
    }
  },
  {
    id: "hakodate-hachimanzaka",
    lat: 41.7634,
    lng: 140.7131,
    anime: { zh: "LoveLive! Sunshine!!", ja: "ラブライブ！サンシャイン!!", en: "Love Live! Sunshine!!" },
    name: { zh: "函馆 八幡坂", ja: "函館 八幡坂", en: "Hachimanzaka Slope" },
    desc: {
      zh: "笔直通向函馆港的绝美坡道，Saint Snow 姐妹与 Aqours 函馆篇经典取景地。",
      ja: "函館港へまっすぐ続く坂道。函館編で印象的に描かれた絶景スポット。",
      en: "Iconic straight slope overlooking Hakodate Bay from the Hokkaido arc."
    },
    access: {
      zh: "函馆市电末广町站步行约 2 分钟",
      ja: "函館市電 末広町電停から徒歩約2分",
      en: "2 min walk from Suehirocho Tram Stop"
    }
  }
];
