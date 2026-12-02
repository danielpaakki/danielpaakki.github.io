/*
 * Evästebanneri ja suostumusten hallinta (itsenäinen, ei riippuvuuksia).
 *
 * Käyttö:
 *   1. Lisää sivulle ennen </body>:  <script src="evasteet.js" defer></script>
 *   2. Valinnainen asetus ennen sitä: <script>window.EVASTEET = { ... }</script>
 *      (ks. DEFAULTS alla: privacyUrl, categories, storageKey, version)
 *   3. Merkitse suostumusta vaativat skriptit näin, niin ne ajetaan vasta
 *      kun kävijä on hyväksynyt kategorian:
 *        <script type="text/plain" data-cookie-category="analytics" src="..."></script>
 *        <script type="text/plain" data-cookie-category="marketing">...</script>
 *      Kategorian `cookies`-lista (esim. ["_ga", "_ga_*"]) poistetaan, jos kävijä
 *      perii suostumuksensa; sivu ladataan silloin uudelleen.
 *   4. Linkki, joka avaa asetukset uudelleen (esim. alatunnisteessa):
 *        <a href="#" data-cookie-settings>Evästeasetukset</a>
 *
 * Valinta tallennetaan selaimen localStorageen (ei evästeeseen) 12 kuukaudeksi.
 * Kun nostat `version`-arvoa, banneri kysyy suostumuksen uudelleen.
 * Ulkoasu käyttää sivun CSS-muuttujia (--brand, --ink, --muted, --line, --radius,
 * --sans, --serif), jos ne on määritelty; muuten oletusvärejä.
 */
(function () {
  "use strict";

  var DEFAULTS = {
    storageKey: "evasteet",
    version: 1,
    maxAgeDays: 365,
    privacyUrl: "tietosuoja.html",
    title: "Evästeet",
    text:
      "Käytämme välttämättömiä tekniikoita, jotta sivusto toimii. " +
      "Muita evästeitä käytetään vain, jos annat siihen luvan. Voit muuttaa valintaasi milloin tahansa.",
    categories: [
      {
        id: "necessary",
        label: "Välttämättömät",
        description: "Sivuston perustoiminnot ja tämän evästevalinnan muistaminen. Aina käytössä.",
        required: true
      },
      {
        id: "analytics",
        label: "Analytiikka",
        description: "Google Analytics -kävijätilastot, joiden avulla parannamme sivustoa.",
        cookies: ["_ga", "_ga_*", "_gid", "_gat*"]
      },
      {
        id: "marketing",
        label: "Markkinointi",
        description: "Mainonnan kohdentaminen ja mainosten tehon mittaaminen (esim. Google ja Meta)."
      }
    ]
  };

  var cfg = Object.assign({}, DEFAULTS, window.EVASTEET || {});
  var optional = cfg.categories.filter(function (c) { return !c.required; });

  // ---------- Tallennus ----------
  function read() {
    try {
      var data = JSON.parse(localStorage.getItem(cfg.storageKey));
      if (!data || data.version !== cfg.version) return null;
      if (Date.now() - data.time > cfg.maxAgeDays * 864e5) return null;
      return data;
    } catch (e) { return null; }
  }
  // Poistaa kategorian evästeet (nimet voivat päättyä *-jokerimerkkiin)
  function clearCookies(patterns) {
    var host = location.hostname, parts = host.split("."), domains = [""];
    for (var i = 0; i < parts.length - 1; i++) domains.push("; domain=." + parts.slice(i).join("."));
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      var hit = patterns.some(function (p) {
        return p.slice(-1) === "*" ? name.indexOf(p.slice(0, -1)) === 0 : name === p;
      });
      if (hit) domains.forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
  }

  function save(choices) {
    var prev = read(), revoked = false;
    cfg.categories.forEach(function (c) {
      if (prev && prev.choices[c.id] && !choices[c.id]) {
        revoked = true;
        if (c.cookies) clearCookies(c.cookies);
      }
    });
    var data = { version: cfg.version, time: Date.now(), choices: choices };
    try { localStorage.setItem(cfg.storageKey, JSON.stringify(data)); } catch (e) {}
    apply(choices);
    document.dispatchEvent(new CustomEvent("evasteet:change", { detail: choices }));
    // Jo ladattuja skriptejä ei voi pysäyttää, joten peruttu suostumus vaatii uudelleenlatauksen
    if (revoked) location.reload();
  }

  // ---------- Suostumusta vaativat skriptit ----------
  function apply(choices) {
    var blocked = document.querySelectorAll('script[type="text/plain"][data-cookie-category]');
    Array.prototype.forEach.call(blocked, function (old) {
      if (!choices[old.getAttribute("data-cookie-category")]) return;
      var s = document.createElement("script");
      Array.prototype.forEach.call(old.attributes, function (a) {
        if (a.name !== "type" && a.name !== "data-cookie-category") s.setAttribute(a.name, a.value);
      });
      s.text = old.text;
      old.parentNode.replaceChild(s, old);
    });
  }

  // Julkinen rajapinta: window.Evasteet.has("analytics"), .open()
  window.Evasteet = {
    has: function (id) {
      var d = read();
      return !!(d && d.choices[id]);
    },
    open: function () { show(true); }
  };

  // ---------- Ulkoasu ----------
  var css =
    ".ev-root{--ev-brand:var(--brand,#1f5aa6);--ev-brand-dark:var(--brand-dark,#17457f);--ev-ink:var(--ink,#13233a);" +
    "--ev-muted:var(--muted,#56637a);--ev-line:var(--line,#d3dce5);--ev-radius:var(--radius,14px);" +
    "position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;display:flex;justify-content:center;pointer-events:none;" +
    "font-family:var(--sans,system-ui,-apple-system,'Segoe UI',sans-serif);color:var(--ev-ink);line-height:1.5}" +
    ".ev-root[hidden]{display:none}" +
    ".ev-box{pointer-events:auto;width:min(560px,100%);background:#fff;border:1px solid var(--ev-line);" +
    "border-radius:var(--ev-radius);box-shadow:0 18px 50px rgba(19,35,58,.18);padding:22px 22px 18px;" +
    "max-height:calc(100vh - 32px);overflow:auto;animation:ev-in .35s ease-out}" +
    "@keyframes ev-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){.ev-box{animation:none}}" +
    ".ev-title{font-family:var(--serif,Georgia,serif);font-size:1.25rem;font-weight:700;margin:0 0 .35em;letter-spacing:-.01em}" +
    ".ev-text{margin:0 0 .9em;font-size:.95rem;color:var(--ev-muted)}" +
    ".ev-text a{color:var(--ev-brand)}" +
    ".ev-cats{display:none;margin:0 0 1em;padding:0;list-style:none;border-top:1px solid var(--ev-line)}" +
    ".ev-root.ev-detail .ev-cats{display:block}" +
    ".ev-cat{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--ev-line)}" +
    ".ev-cat strong{display:block;font-size:.95rem}" +
    ".ev-cat span{display:block;font-size:.85rem;color:var(--ev-muted)}" +
    ".ev-switch{position:relative;flex:none;width:46px;height:26px;margin-top:2px}" +
    ".ev-switch input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}" +
    ".ev-switch i{position:absolute;inset:0;border-radius:99px;background:#c3ccd6;transition:background .2s;pointer-events:none}" +
    ".ev-switch i::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;" +
    "box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}" +
    ".ev-switch input:checked+i{background:var(--ev-brand)}" +
    ".ev-switch input:checked+i::after{transform:translateX(20px)}" +
    ".ev-switch input:disabled{cursor:not-allowed}.ev-switch input:disabled+i{opacity:.55}" +
    ".ev-switch input:focus-visible+i{outline:3px solid var(--ev-brand);outline-offset:2px}" +
    ".ev-actions{display:flex;flex-wrap:wrap;gap:8px}" +
    ".ev-btn{flex:1 1 auto;font:inherit;font-weight:600;font-size:.92rem;padding:.7em 1.1em;border-radius:999px;cursor:pointer;" +
    "border:2px solid var(--ev-brand);background:var(--ev-brand);color:#fff;transition:background .2s,border-color .2s,color .2s}" +
    ".ev-btn:hover{background:var(--ev-brand-dark);border-color:var(--ev-brand-dark)}" +
    ".ev-btn-ghost{background:transparent;color:var(--ev-ink);border-color:var(--ev-ink)}" +
    ".ev-btn-ghost:hover{background:var(--ev-ink);color:#fff;border-color:var(--ev-ink)}" +
    ".ev-btn-link{flex:0 1 auto;background:none;border-color:transparent;color:var(--ev-brand);text-decoration:underline;padding-inline:.4em}" +
    ".ev-btn-link:hover{background:none;border-color:transparent;color:var(--ev-brand-dark)}" +
    ".ev-btn:focus-visible{outline:3px solid var(--ev-brand);outline-offset:2px}" +
    ".ev-save{display:none}.ev-root.ev-detail .ev-save{display:block}.ev-root.ev-detail .ev-more{display:none}" +
    "@media (max-width:520px){.ev-root{left:8px;right:8px;bottom:8px}.ev-box{padding:18px 16px 14px}.ev-btn{flex-basis:100%}}";

  var root, lastFocus;

  function build() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    root = document.createElement("div");
    root.className = "ev-root";
    root.hidden = true;

    var cats = cfg.categories.map(function (c) {
      return (
        '<li class="ev-cat"><div><strong id="ev-l-' + c.id + '">' + c.label + "</strong>" +
        "<span>" + c.description + "</span></div>" +
        '<label class="ev-switch"><input type="checkbox" data-cat="' + c.id + '" aria-labelledby="ev-l-' + c.id + '"' +
        (c.required ? " checked disabled" : "") + "><i></i></label></li>"
      );
    }).join("");

    var privacy = cfg.privacyUrl
      ? ' <a href="' + cfg.privacyUrl + '">Lue lisää tietosuojaselosteesta</a>.'
      : "";

    root.innerHTML =
      '<div class="ev-box" role="dialog" aria-modal="false" aria-labelledby="ev-title" aria-describedby="ev-text">' +
      '<p class="ev-title" id="ev-title">' + cfg.title + "</p>" +
      '<p class="ev-text" id="ev-text">' + cfg.text + privacy + "</p>" +
      '<ul class="ev-cats">' + cats + "</ul>" +
      '<div class="ev-actions">' +
      (optional.length
        ? '<button type="button" class="ev-btn" data-ev="all">Hyväksy kaikki</button>' +
          '<button type="button" class="ev-btn ev-btn-ghost" data-ev="necessary">Vain välttämättömät</button>' +
          '<button type="button" class="ev-btn ev-btn-ghost ev-save" data-ev="save">Tallenna valinnat</button>' +
          '<button type="button" class="ev-btn ev-btn-link ev-more" data-ev="more">Asetukset</button>'
        : '<button type="button" class="ev-btn" data-ev="necessary">Selvä</button>') +
      "</div></div>";

    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ev]");
      if (!b) return;
      var act = b.getAttribute("data-ev");
      if (act === "more") {
        root.classList.add("ev-detail");
        var first = root.querySelector(".ev-cats input:not(:disabled)");
        if (first) first.focus();
        return;
      }
      var choices = {};
      cfg.categories.forEach(function (c) {
        var box = root.querySelector('input[data-cat="' + c.id + '"]');
        choices[c.id] = c.required || act === "all" || (act === "save" && box.checked);
      });
      save(choices);
      hide();
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && read()) hide();
    });

    document.body.appendChild(root);
  }

  function show(detail) {
    if (!root) build();
    var d = read();
    cfg.categories.forEach(function (c) {
      var box = root.querySelector('input[data-cat="' + c.id + '"]');
      box.checked = c.required || !!(d && d.choices[c.id]);
    });
    root.classList.toggle("ev-detail", !!detail && optional.length > 0);
    lastFocus = document.activeElement;
    root.hidden = false;
    if (detail) {
      var target = root.querySelector(".ev-cats input:not(:disabled)") || root.querySelector(".ev-btn");
      target.focus();
    }
  }

  function hide() {
    root.hidden = true;
    if (lastFocus && lastFocus.focus && lastFocus !== document.body) lastFocus.focus();
  }

  function init() {
    document.addEventListener("click", function (e) {
      var link = e.target.closest("[data-cookie-settings]");
      if (!link) return;
      e.preventDefault();
      show(true);
    });
    var d = read();
    if (d) apply(d.choices);
    else show(false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
