// 首頁右下角的公告鈴鐺：index.md 最下面 <dialog id="rip-notices"> 裡每則 <article data-id> 是一則公告。
// 看過的 id 記在這台瀏覽器的 localStorage，還沒看過的則數顯示在按鈕的徽章上。
(function () {
  var KEY = "rip-notices-seen";
  function seen() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save(ids) {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) { /* 私密瀏覽等情況存不了，就每次都當未讀 */ }
  }
  function init() {
    var btn = document.querySelector(".rip-notice-btn");
    var dlg = document.getElementById("rip-notices");
    if (!btn || !dlg || btn.dataset.ready) return;
    btn.dataset.ready = "1";
    var items = [].slice.call(dlg.querySelectorAll(".rip-notice[data-id]"));
    var ids = items.map(function (a) { return a.dataset.id; });
    var count = btn.querySelector(".rip-notice-btn__count");
    var fab = btn.closest(".rip-notice-fab");
    var peek = fab && fab.querySelector(".rip-notice-fab__peek");

    function refresh() {
      var s = seen();
      var unread = ids.filter(function (id) { return s.indexOf(id) < 0; }).length;
      btn.classList.toggle("is-unread", unread > 0);
      count.textContent = unread ? String(unread) : "";
      count.setAttribute("aria-label", unread + " 則未讀公告");
      // 有未讀時，鈴鐺旁邊冒出最新一則未讀的標題，點了一樣打開公告
      var first = items.filter(function (a) { return s.indexOf(a.dataset.id) < 0; })[0];
      var h = first && first.querySelector("h3");
      if (h) { h = h.cloneNode(true); var link = h.querySelector(".headerlink"); if (link) link.remove(); }   // 標題後面有永久連結的 #
      if (peek) peek.textContent = h ? h.textContent.trim() : "";
      if (fab) fab.classList.toggle("is-unread", unread > 0);
      // 「NEW」標籤留到下次打開才拿掉，這次打開還看得出哪幾則是新的
      items.forEach(function (a) { a.classList.toggle("is-new", s.indexOf(a.dataset.id) < 0); });
    }
    btn.addEventListener("click", function () {
      refresh();
      if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
      var s = seen();
      ids.forEach(function (id) { if (s.indexOf(id) < 0) s.push(id); });
      save(s);
      btn.classList.remove("is-unread");
      if (fab) fab.classList.remove("is-unread");
      count.textContent = "";
    });
    if (peek) peek.addEventListener("click", function () { btn.click(); });
    function close() { if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open"); }
    dlg.querySelector(".rip-notices__close").addEventListener("click", close);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });   // 點對話框外面的暗色背景也會關
    refresh();
  }
  if (window.document$) window.document$.subscribe(init); else init();
})();
