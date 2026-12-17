// 頂端公告列的期末專題倒數。截止時間寫在 overrides/main.html 的 data-deadline（台灣時間）。
// 截止前 24 小時進入「警報模式」：<html> 加上 rip-alert，公告列變警戒膠帶、首頁出現大倒數、分頁標題跟著倒數。
// 網址加 ?alert=1／?alert=0 可以強制打開或關掉（預覽用）。截止之後換成「終場」模式（rip-final）。
(function () {
  var ALERT_MS = 24 * 3600 * 1000;
  var TITLE_RE = /^⏰ [0-9:]+ 截止 · /;
  var force = new URLSearchParams(location.search).get("alert");
  // 截止之後是「終場」模式（html.rip-final）。?final=1／?final=0 可以預覽或關掉。
  var forceFinal = new URLSearchParams(location.search).get("final");

  function pad(n) { return String(n).padStart(2, "0"); }
  function put(root, unit, value) {
    root.querySelectorAll('[data-u="' + unit + '"]').forEach(function (b) {
      if (b.textContent !== String(value)) b.textContent = value;
    });
  }

  function tick() {
    var src = document.querySelector(".rip-countdown[data-deadline]");
    if (!src) return;
    var end = Date.parse(src.dataset.deadline);
    if (isNaN(end)) return;
    var left = end - Date.now();
    var html = document.documentElement;
    var on = force === "1" || force === "hot" || force === "max";
    var fin = forceFinal === "1" || (forceFinal !== "0" && left <= 0);
    var alert = !fin && (on ? left > 0 : force === "0" ? false : left > 0 && left <= ALERT_MS);
    html.classList.toggle("rip-alert", alert);
    html.classList.toggle("rip-final", fin);
    if (fin) confetti();
    // 越接近越激烈：最後 1 小時 rip-alert-hot，最後 10 分鐘 rip-alert-max（?alert=hot／max 可以預覽）
    var hot = alert && (force === "hot" || force === "max" || left <= 3600000);
    var max = alert && (force === "max" || left <= 600000);
    html.classList.toggle("rip-alert-hot", hot);
    html.classList.toggle("rip-alert-max", max);

    var base = document.title.replace(TITLE_RE, "");
    if (left <= 0) {
      src.classList.add("is-over");
      var clock = src.querySelector(".rip-countdown__clock");
      if (clock) clock.textContent = "已截止";
      if (document.title !== base) document.title = base;
      return;
    }
    var s = Math.floor(left / 1000);
    var hTotal = Math.floor(s / 3600);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;

    put(src, "d", d); put(src, "h", pad(h)); put(src, "m", pad(m)); put(src, "s", pad(s));
    src.classList.toggle("is-urgent", left < 3 * 86400000);
    src.classList.toggle("is-lastday", d === 0);

    // 首頁的大倒數（.rip-doom）用總時數，進度條是 24 小時裡還剩多少
    document.querySelectorAll(".rip-doom").forEach(function (el) {
      put(el, "H", pad(hTotal)); put(el, "m", pad(m)); put(el, "s", pad(s));
      // 秒數每跳一次就重播一次「彈一下」的動畫
      var sec = el.querySelector("[data-u='s']");
      if (sec && sec.dataset.last !== String(s)) {
        sec.dataset.last = String(s);
        sec.classList.remove("is-tick"); void sec.offsetWidth; sec.classList.add("is-tick");
      }
      el.style.setProperty("--left", Math.max(0, Math.min(1, left / ALERT_MS)).toFixed(4));
      var pct = el.querySelector("[data-u='pct']");
      if (pct) pct.textContent = Math.max(1, Math.floor(Math.min(1, left / ALERT_MS) * 100)) + "%";
    });

    var title = alert ? "⏰ " + pad(hTotal) + ":" + pad(m) + ":" + pad(s) + " 截止 · " + base : base;
    if (document.title !== title) document.title = title;
  }

  // 終場模式第一次打開首頁時，灑一陣金色彩帶（每個分頁工作階段一次，偏好減少動態就不灑）
  function confetti() {
    if (!document.querySelector(".rip-hero") || document.querySelector(".rip-confetti")) return;
    try { if (sessionStorage.getItem("rip-final-confetti")) return; sessionStorage.setItem("rip-final-confetti", "1"); } catch (e) {}
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var colors = ["#ffd23f", "#ffe9a0", "#e0a516", "#fff6d6", "#c48a0a", "#ff2e88", "#2de2e6"];
    var box = document.createElement("div");
    box.className = "rip-confetti";
    box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 90; i++) {
      var c = document.createElement("i");
      var w = 6 + Math.random() * 6;
      c.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + w.toFixed(1) + "px;height:" + (w * (1.4 + Math.random())).toFixed(1) +
        "px;background:" + colors[i % 5 === 0 ? 5 + (i % 2) : Math.floor(Math.random() * 5)] +
        ";animation-duration:" + (3.6 + Math.random() * 3).toFixed(2) + "s;animation-delay:" + (Math.random() * 1.6).toFixed(2) +
        "s;--dx:" + ((Math.random() - .5) * 220).toFixed(0) + "px;--rot:" + ((Math.random() - .5) * 1440).toFixed(0) + "deg";
      box.appendChild(c);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 9000);
  }

  tick();
  setInterval(tick, 1000);
  if (window.document$) window.document$.subscribe(tick);
})();
