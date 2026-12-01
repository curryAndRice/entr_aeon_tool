/* 高専購買部 商品データ
 * 商品名・価格・詳細は items_info.txt の内容です。
 * 在庫数・アレルゲンは仮データです(実際の商品情報に差し替えてください)。
 */
window.SHOP = {
  name: "高専購買部",

  // 特定原材料8品目
  allergenList: ["卵", "乳", "小麦", "そば", "落花生", "えび", "かに", "くるみ"],

  // 在庫がこの数以下なら「残りわずか」
  lowStock: 5,

  categories: [
    { id: "sweets", name: "おかし",   sub: "スナック・グミ・チョコ",   emoji: "🍬", photo: "items/IMG_6662.jpg" },
    { id: "ice",    name: "アイス",   sub: "冷凍ケースにあります",     emoji: "🍦", photo: "items/IMG_6663.jpg" },
    { id: "bread",  name: "パン",     sub: "菓子パン・焼き菓子",       emoji: "🍞", photo: "items/IMG_6667.jpg" },
    { id: "noodle", name: "カプヌ",   sub: "カップ麺・カップスープ",   emoji: "🍜", photo: "items/IMG_6666.jpg" },
    { id: "drink",  name: "のみもの", sub: "お茶・炭酸・コーヒー",     emoji: "🥤", photo: "items/IMG_6665.jpg" },
    { id: "paper",  name: "ペーパー", sub: "文房具・ノート類・日用品", emoji: "📝", photo: "items/IMG_6664.jpg" }
  ],

  // food: false の商品はアレルゲン欄を表示しません
  products: [
    /* おかし */
    { id: "pizza-potato", name: "ピザポテト", category: "sweets", price: 80, stock: 24,
      desc: "ピザ風味のスナック、ミニサイズ",
      allergens: ["乳", "小麦"], image: "items/IMG_6674.jpg" },
    { id: "pretz-salad", name: "プリッツ(旨サラダ味)", category: "sweets", price: 130, stock: 15,
      desc: "コスパ良き、女の子にシェアするのも良き!",
      allergens: ["小麦", "乳"], image: "items/IMG_6675.jpg" },
    { id: "pure-muscat", name: "ピュレグミ(マスカット味)", category: "sweets", price: 160, stock: 8,
      desc: "甘酸っぱい初恋の味!好きなあの子が食べてるかも",
      allergens: [], image: "items/IMG_6676.jpg" },
    { id: "petit-choco", name: "チョコチップクッキー", category: "sweets", price: 90, stock: 3,
      desc: "お手頃価格でたくさん食べれる。",
      allergens: ["乳", "卵", "小麦"], note: "このほか大豆を含みます(パッケージ表示より)。", image: "items/IMG_6686.jpg" },

    /* アイス */
    { id: "choco-monaka-jumbo", name: "チョコモナカジャンボ", category: "ice", price: 170, stock: 5,
      desc: "アイスの王道、チョコ増量キャンペーン中!!",
      allergens: ["乳", "小麦"], image: "items/IMG_6673.jpg" },

    /* パン */
    { id: "choco-melon", name: "チョコチップメロンパン", category: "bread", price: 150, stock: 7,
      desc: "おやつにどうですか?",
      allergens: ["乳", "卵", "小麦"], image: "items/IMG_6684.jpg" },
    { id: "bitter-pound", name: "ビターチョコパウンド", category: "bread", price: 130, stock: 4,
      desc: "3時のおやつにどうですか?",
      allergens: ["卵", "乳", "小麦"], image: "items/IMG_6685.jpg" },

    /* カプヌ */
    { id: "hakata-ramen", name: "博多豚骨ラーメン", category: "noodle", price: 110, stock: 18,
      desc: "カップラーメンで人気No.1",
      allergens: ["小麦"], image: "items/IMG_6679.jpg" },
    { id: "kara-ramen", name: "辛い!拉麺", category: "noodle", price: 100, stock: 9,
      desc: "ワンコインでラーメンが買えちゃう!?",
      allergens: ["小麦", "卵"], image: "items/IMG_6680.jpg" },

    /* のみもの */
    { id: "sokenbicha", name: "爽健美茶", category: "drink", price: 180, stock: 22,
      desc: "健康第一イケメン山根くんの一押し!",
      allergens: [], image: "items/IMG_6681.jpg" },
    { id: "sprite", name: "スプライト", category: "drink", price: 180, stock: 16,
      desc: "気分がスッキリ!運動後に最高!",
      allergens: [], image: "items/IMG_6682.jpg" },
    { id: "fanta-orange", name: "ファンタ(オレンジ味)", category: "drink", price: 180, stock: 0,
      desc: "王道の炭酸水",
      allergens: [], image: "items/IMG_6683.jpg" },

    /* ペーパー */
    { id: "section-paper", name: "方眼紙", category: "paper", price: 500, stock: 12, food: false,
      desc: "誰も持ってないから、持ってたらクラスのヒーロー!売って丸儲け!",
      image: "items/IMG_6677.jpg" },
    { id: "report-pad", name: "レポート用紙", category: "paper", price: 300, stock: 30, food: false,
      desc: "切っても切り離せない高専生活の必需品",
      image: "items/IMG_6678.jpg" }
  ]
};
