(function () {
  "use strict";
  var SHOP = window.SHOP;
  var params = new URLSearchParams(location.search);
  var page = document.body.getAttribute("data-page");

  /* ---------- ユーティリティ ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function yen(n) { return "¥" + n.toLocaleString("ja-JP"); }
  function catById(id) { return SHOP.categories.filter(function (c) { return c.id === id; })[0]; }
  function prodById(id) { return SHOP.products.filter(function (p) { return p.id === id; })[0]; }

  // 検索用に正規化: 全角半角統一・小文字化・カタカナ→ひらがな
  function norm(s) {
    return String(s).normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g, function (c) {
      return String.fromCharCode(c.charCodeAt(0) - 0x60);
    });
  }

  function stockBadge(p, large) {
    var cls, icon, text;
    if (p.stock <= 0) { cls = "stock-out"; icon = "✕"; text = "売り切れ"; }
    else if (p.stock <= SHOP.lowStock) { cls = "stock-low"; icon = "!"; text = "残りわずか(" + p.stock + "個)"; }
    else { cls = "stock-ok"; icon = "✓"; text = "在庫あり(" + p.stock + "個)"; }
    return '<span class="stock ' + cls + (large ? " stock-lg" : "") + '"><span aria-hidden="true">' + icon + "</span>" + text + "</span>";
  }

  function thumb(p, eager) {
    return '<div class="thumb"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + 'の写真"' +
      (eager ? "" : ' loading="lazy"') + ' decoding="async"></div>';
  }

  function card(p) {
    return '<li><a class="product-card' + (p.stock <= 0 ? " is-soldout" : "") + '" href="item.html?id=' + encodeURIComponent(p.id) + '">' +
      thumb(p) +
      '<div class="product-card-body"><span class="product-name">' + esc(p.name) + "</span>" +
      '<span class="product-price">' + yen(p.price) + "<small>(税込)</small></span>" +
      stockBadge(p) + "</div></a></li>";
  }

  /* ---------- 共通ヘッダー・フッター ---------- */
  function renderChrome() {
    var q = params.get("q") || "";
    // index.html は最初の入り口。ほかのページのロゴは商品一覧へ戻る
    var home = page === "index" ? "index.html" : "search.html";
    document.getElementById("site-header").innerHTML =
      '<a class="skip-link" href="#main">本文へ移動</a>' +
      '<div class="container">' +
      '<a class="logo" href="' + home + '" aria-label="' + SHOP.name + ' メニュー表 ' + (page === "index" ? "トップへ" : "商品一覧へ") + '">' +
      '<span class="logo-mark" aria-hidden="true">高</span>' +
      '<span class="logo-text">' + SHOP.name + "<small>メニュー表</small></span></a>" +
      '<form class="search" action="search.html" role="search">' +
      '<label for="q" style="position:absolute;left:-9999px">商品名・カテゴリ・説明から探す</label>' +
      '<input id="q" name="q" type="search" placeholder="商品名・カテゴリで探す" autocomplete="off" value="' + esc(q) + '">' +
      '<button type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>' +
      '<span class="search-label-text">検索</span></button></form></div>';

    document.getElementById("site-footer").innerHTML =
      '<div class="container"><p>' + SHOP.name + " メニュー表(試作版)</p>" +
      "<p>掲載している在庫数・アレルゲン情報は仮データです。実際の商品はパッケージの表示をご確認ください。</p></div>";
  }

  /* ---------- 店内マップ ---------- */
  var ZONES = [
    { cat: "paper",  x: 115, y: 833,  w: 367, h: 122, vertical: false },
    { cat: "drink",  x: 115, y: 957,  w: 150, h: 484, vertical: true },
    { cat: "noodle", x: 459, y: 1076, w: 101, h: 364, vertical: true },
    { cat: "bread",  x: 560, y: 1076, w: 101, h: 364, vertical: true },
    { cat: "ice",    x: 852, y: 837,  w: 151, h: 244, vertical: false },
    { cat: "sweets", x: 906, y: 1082, w: 97,  h: 430, vertical: true }
  ];

  /* mode: "link"   = タップでカテゴリへ移動(トップページ)
   *       "locate" = 該当の棚を光らせる(商品ページ・ラベルなし・操作不可) */
  function mapSvg(current, mode) {
    var locate = mode === "locate";
    var cur = current ? catById(current) : null;
    var label = locate
      ? "店内マップ。この商品は" + (cur ? cur.name : "") + "の棚にあります"
      : "店内マップ。区画を選ぶとそのカテゴリの商品を表示します";
    var s = '<svg class="map-svg' + (locate ? " is-locate" : "") + '" viewBox="90 810 940 1050" role="' + (locate ? "img" : "group") + '" aria-label="' + esc(label) + '">';
    s += '<rect class="floor" x="115" y="833" width="888" height="922"/>';
    s += '<g class="static"><rect x="115" y="1585" width="550" height="80"/>' +
      (locate ? "" : '<text x="390" y="1625" text-anchor="middle" dominant-baseline="central">レジ</text>') + "</g>";
    ZONES.forEach(function (z) {
      var c = catById(z.cat);
      var cx = z.x + z.w / 2, cy = z.y + z.h / 2;
      var on = current === z.cat;
      var rect = '<rect x="' + z.x + '" y="' + z.y + '" width="' + z.w + '" height="' + z.h + '"/>';
      if (locate) {
        s += '<g class="zone' + (on ? " is-target" : "") + '">' + rect + "</g>";
        return;
      }
      var textAttr = z.vertical ? ' style="writing-mode:vertical-rl;text-orientation:upright"' : "";
      s += '<a class="zone' + (on ? " is-current" : "") + '" href="search.html?cat=' + z.cat + '" aria-label="' + esc(c.name) + 'の商品を見る">' +
        rect + '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" dominant-baseline="central"' + textAttr + ">" + esc(c.name) + "</text></a>";
    });
    // ドア
    s += '<line x1="730" y1="1755" x2="860" y2="1755" stroke="#fff" stroke-width="8"/>';
    s += '<path d="M730 1755 A130 130 0 0 1 860 1625" fill="none" stroke="#767676" stroke-width="3" stroke-dasharray="8 8"/>';
    if (!locate) s += '<text class="door-label" x="795" y="1820" text-anchor="middle">ドア</text>';
    return s + "</svg>";
  }

  /* ---------- index.html (入り口ページ) ---------- */
  function renderIndex() {
    var html = '<section class="welcome" aria-labelledby="welcome-h">' +
      '<h1 id="welcome-h">' + SHOP.name + " メニュー表</h1>" +
      '<p class="lead">買いたいものを、検索・店内マップ・カテゴリから探せます。在庫もチェックできます。</p>' +
      '<p><a class="btn" href="search.html">すべての商品を見る</a></p></section>';

    html += '<section aria-labelledby="map-h"><h2 id="map-h">店内マップ</h2><div class="map-wrap">' +
      mapSvg(null, "link") + '<p class="map-hint">青い区画をタップすると、その棚の商品が見られます。</p></div></section>';

    html += '<section aria-labelledby="cat-h"><h2 id="cat-h">カテゴリから探す</h2><ul class="category-grid">';
    SHOP.categories.forEach(function (c) {
      html += '<li><a class="category-link" href="search.html?cat=' + c.id + '"><span class="category-emoji" aria-hidden="true">' + c.emoji + '</span>' +
        '<span class="category-name">' + c.name + '</span><span class="category-sub">' + c.sub + "</span></a></li>";
    });
    html += "</ul></section>";

    document.getElementById("main").innerHTML = html;
    document.title = "メニュー表 | " + SHOP.name;
  }

  /* ---------- search.html (商品一覧・検索結果。マップなし) ---------- */
  function renderSearch() {
    var cat = params.get("cat");
    var q = (params.get("q") || "").trim();
    var curCat = cat ? catById(cat) : null;
    if (!curCat) cat = null;

    var html = '<nav class="chips" aria-label="カテゴリで絞り込む"><ul>' +
      '<li><a class="chip' + (!cat && !q ? " is-current" : "") + '" href="search.html"' + (!cat && !q ? ' aria-current="true"' : "") + ">すべて</a></li>";
    SHOP.categories.forEach(function (c) {
      html += '<li><a class="chip' + (c.id === cat ? " is-current" : "") + '" href="search.html?cat=' + c.id + '"' +
        (c.id === cat ? ' aria-current="true"' : "") + ">" + c.emoji + " " + c.name + "</a></li>";
    });
    html += "</ul></nav>";

    var list = SHOP.products.slice();
    var title;
    if (q) {
      var words = norm(q).split(/\s+/).filter(Boolean);
      list = list.filter(function (p) {
        var c = catById(p.category);
        var hay = norm([p.name, c.name, c.sub, p.desc].join(" "));
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      });
      title = "検索結果(" + list.length + "件)";
    } else if (curCat) {
      list = list.filter(function (p) { return p.category === cat; });
      title = curCat.name + "(" + list.length + "件)";
    } else {
      title = "すべての商品(" + list.length + "件)";
    }

    html += '<section aria-labelledby="list-h"><h1 id="list-h">' + esc(title) + "</h1>";
    if (q) html += '<p class="lead" id="q-echo"></p>';
    if (curCat && !q) html += '<img class="shelf-photo" src="' + esc(curCat.photo) + '" alt="' + esc(curCat.name) + 'の棚の様子" loading="lazy">';
    if (list.length) {
      html += '<ul class="product-grid cols-auto">' + list.map(card).join("") + "</ul>";
    } else {
      html += '<div class="empty"><p><strong>見つかりませんでした。</strong><br>別のキーワードで試すか、カテゴリから探してください。</p>' +
        '<a class="btn" href="search.html">すべての商品を見る</a></div>';
    }
    html += "</section>";

    document.getElementById("main").innerHTML = html;
    document.title = (q ? "「" + q + "」の検索結果" : curCat ? curCat.name : "商品一覧") + " | " + SHOP.name;
    var echo = document.getElementById("q-echo");
    if (echo) echo.textContent = "「" + q + "」で、商品名・カテゴリ・説明を検索しました。";
  }

  /* ---------- item.html (商品詳細) ---------- */
  function renderItem() {
    var p = prodById(params.get("id"));
    var main = document.getElementById("main");
    if (!p) {
      main.innerHTML = '<div class="empty"><h1>商品が見つかりません</h1><p>URLが正しくないか、取り扱いが終了した可能性があります。</p>' +
        '<a class="btn" href="search.html">商品一覧へ戻る</a></div>';
      document.title = "商品が見つかりません | " + SHOP.name;
      return;
    }
    var c = catById(p.category);
    var isFood = p.food !== false;

    var html = '<nav class="breadcrumb" aria-label="パンくずリスト"><ol>' +
      '<li><a href="search.html">商品一覧</a></li>' +
      '<li><a href="search.html?cat=' + c.id + '">' + c.name + "</a></li>" +
      '<li aria-current="page">' + esc(p.name) + "</li></ol></nav>";

    html += '<article class="detail">' + thumb(p, true) + '<div class="detail-info">' +
      '<div class="detail-head"><div class="detail-title">' +
      '<p class="detail-category"><a href="search.html?cat=' + c.id + '">' + c.emoji + " " + c.name + "</a></p>" +
      "<h1>" + esc(p.name) + "</h1>" +
      '<p class="detail-price">' + yen(p.price) + "<small> (税込)</small></p>" +
      "<div>" + stockBadge(p, true) + "</div></div>" +
      '<figure class="detail-map">' + mapSvg(p.category, "locate") +
      '<figcaption><span aria-hidden="true">📍</span> ' + c.name + "の棚</figcaption></figure></div>" +
      '<p class="detail-desc">' + esc(p.desc) + "</p>";

    if (isFood) {
      var has = p.allergens || [];
      html += '<section class="allergen-box" aria-labelledby="alg-h"><h2 id="alg-h">アレルゲン(特定原材料8品目)</h2>';
      if (!has.length) html += '<p class="allergen-none">8品目は含まれていません</p>';
      html += '<ul class="allergen-list">';
      SHOP.allergenList.forEach(function (a) {
        var on = has.indexOf(a) !== -1;
        html += '<li class="' + (on ? "is-on" : "") + '"><span>' + a + '</span><span class="mark">' +
          (on ? "● 含む" : "含まない") + "</span></li>";
      });
      html += "</ul>";
      if (p.note) html += '<p class="allergen-note">' + esc(p.note) + "</p>";
      html += '<p class="allergen-note">表示は仮データです。ご購入前にパッケージの原材料表示を必ずご確認ください。</p></section>';
    }
    html += '<p class="dummy-note">在庫数は仮データです。</p>';
    html += "</div></article>";

    // その他のおすすめ(同じカテゴリ → ほかのカテゴリ)
    var others = SHOP.products.filter(function (x) { return x.id !== p.id; });
    var same = others.filter(function (x) { return x.category === p.category; });
    var rest = others.filter(function (x) { return x.category !== p.category; });
    var rec = same.concat(rest).slice(0, 6);
    html += '<section aria-labelledby="rec-h"><h2 id="rec-h">その他のおすすめ</h2><ul class="product-grid">' +
      rec.map(card).join("") + "</ul></section>";
    html += '<p class="back-top"><a class="btn" href="search.html">商品一覧へ戻る</a></p>';

    main.innerHTML = html;
    document.title = p.name + " | " + SHOP.name;
  }

  renderChrome();
  if (page === "index") renderIndex();
  else if (page === "search") renderSearch();
  else if (page === "item") renderItem();
})();
