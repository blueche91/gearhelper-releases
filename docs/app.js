// Renders the page from content.json. All texts live there; this file holds only layout.
(function () {
  "use strict";
  var ICONS = {
    mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    import: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 19h20"/>',
    sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9a4 4 0 0 1 0 6"/>'
  };
  var data, lang;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function icon(key) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[key] || ICONS.mouse) + "</svg>";
  }
  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "ru") return q;
    try { var s = localStorage.getItem("lang"); if (s === "en" || s === "ru") return s; } catch (e) {}
    return (navigator.language || "en").toLowerCase().indexOf("ru") === 0 ? "ru" : "en";
  }

  function hero(t) {
    var shot = data.screenshots[0];
    return '<section class="hero wrap" id="top"><div class="hero-text">' +
      '<p class="kicker">' + esc(t.hero.kicker) + "</p><h1>" + esc(t.hero.title) + "</h1>" +
      '<p class="lead">' + esc(t.hero.text) + "</p>" +
      '<p class="cta"><a class="btn" href="' + esc(data.download) + '">' + esc(t.hero.button) + "</a>" +
      '<span class="note">' + esc(t.hero.note) + "</span></p></div>" +
      '<figure class="hero-shot"><img src="' + esc(shot.file) + '" alt="' + esc(shot[lang]) + '" width="1025" height="750"></figure></section>';
  }
  function features(t) {
    var cards = t.features.map(function (f) {
      var tag = f.experimental ? ' <span class="tag">' + esc(t.experimental) + "</span>" : "";
      return '<li class="card">' + icon(f.icon) + "<h3>" + esc(f.title) + tag + "</h3><p>" + esc(f.text) + "</p></li>";
    }).join("");
    return '<section class="wrap" id="features"><h2>' + esc(t.featuresTitle) + '</h2><ul class="grid">' + cards +
      '</ul><p class="muted">' + esc(t.featuresNote) + "</p></section>";
  }
  function gallery() {
    var figs = data.screenshots.slice(1).map(function (s) {
      return '<figure><img src="' + esc(s.file) + '" alt="' + esc(s[lang]) + '" loading="lazy"><figcaption>' + esc(s[lang]) + "</figcaption></figure>";
    }).join("");
    return '<section class="wrap gallery">' + figs + "</section>";
  }
  function devices(t) {
    var groups = t.devices.map(function (g) {
      return "<div><h3>" + esc(g.group) + "</h3><ul>" + g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    return '<section class="wrap" id="devices"><h2>' + esc(t.devicesTitle) + '</h2><div class="devices">' + groups +
      '</div><p class="muted">' + esc(t.devicesNote) + "</p></section>";
  }
  function download(t) {
    var steps = t.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    var priv = t.privacy.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    return '<section class="wrap split" id="download"><div><h2>' + esc(t.downloadTitle) + "</h2><ol class=\"steps\">" + steps +
      '</ol><p class="muted">' + esc(t.downloadNote) + '</p><p><a class="btn" href="' + esc(data.download) + '">' + esc(t.hero.button) + "</a></p></div>" +
      "<div><h2>" + esc(t.privacyTitle) + '</h2><ul class="checks">' + priv + "</ul></div></section>";
  }
  function faq(t) {
    var items = t.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("");
    return '<section class="wrap" id="faq"><h2>' + esc(t.faqTitle) + "</h2>" + items + "</section>";
  }

  function render() {
    var t = data[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    document.getElementById("nav").innerHTML = ["features", "devices", "download", "faq"].map(function (k) {
      return '<a href="#' + k + '">' + esc(t.nav[k]) + "</a>";
    }).join("");
    document.getElementById("app").innerHTML = hero(t) + features(t) + gallery() + devices(t) + download(t) + faq(t);
    document.getElementById("foot").innerHTML = '<p><a href="' + esc(data.issues) + '">' + esc(t.feedback) + "</a></p><p class=\"muted\">" + esc(t.footer) + "</p>";
    Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang button");
    if (!b || !data) return;
    lang = b.getAttribute("data-lang");
    try { localStorage.setItem("lang", lang); } catch (err) {}
    render();
  });

  lang = pickLang();
  fetch("content.json").then(function (r) { return r.json(); }).then(function (d) { data = d; render(); })
    .catch(function () {
      document.getElementById("app").innerHTML = '<section class="hero wrap"><h1>Gear Helper</h1><p><a class="btn" href="https://github.com/blueche91/gearhelper-releases/releases/latest">Download</a></p></section>';
    });
})();
