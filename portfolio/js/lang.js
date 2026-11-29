(function () {
  var en = document.getElementById("lang-en");
  var zh = document.getElementById("lang-zh");
  if (!en || !zh) return;

  function sync() {
    var isZh = zh.checked;
    document.documentElement.lang = isZh ? "zh-HK" : "en";
    try {
      localStorage.setItem("kk-lang", isZh ? "zh" : "en");
    } catch (e) {}

    var nav = document.querySelector(".site-nav");
    if (nav) nav.setAttribute("aria-label", isZh ? "本頁" : "On this page");

    var group = document.querySelector(".lang-toggle");
    if (group) group.setAttribute("aria-label", isZh ? "語言" : "Language");
  }

  try {
    if (localStorage.getItem("kk-lang") === "zh") zh.checked = true;
  } catch (e) {}

  sync();
  en.addEventListener("change", sync);
  zh.addEventListener("change", sync);
  document.addEventListener("DOMContentLoaded", sync);
})();
