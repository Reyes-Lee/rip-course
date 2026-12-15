// 頂端公告列的期末專題倒數。截止時間寫在 overrides/main.html 的 data-deadline（台灣時間）。
// 截止前 24 小時進入「警報模式」：<html> 加上 rip-alert，公告列變警戒膠帶、首頁出現大倒數、分頁標題跟著倒數。
// 網址加 ?alert=1／?alert=0 可以強制打開或關掉（預覽用）。
(function () {
  var ALERT_MS = 24 * 3600 * 1000;
  var TITLE_RE = /^⏰ [0-9:]+ 截止 · /;
  var force = new URLSearchParams(location.search).get("alert");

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
    var alert = on ? left > 0 : force === "0" ? false : left > 0 && left <= ALERT_MS;
    html.classList.toggle("rip-alert", alert);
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

  tick();
  setInterval(tick, 1000);
  if (window.document$) window.document$.subscribe(tick);
})();
