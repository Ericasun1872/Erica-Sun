(function () {
  var root = document.documentElement;
  var button = document.getElementById("lang-toggle");
  var key = "jungs-kitchen-lang";

  function titleFor(lang) {
    return lang === "en"
      ? "Jung's Kitchen · Korean Side Dishes"
      : "정가네 반찬 · Jung's Kitchen";
  }

  function apply(lang) {
    var next = lang === "en" ? "en" : "ko";
    root.lang = next;
    document.title = titleFor(next);
    var nav = document.getElementById("site-nav");
    if (nav) nav.setAttribute("aria-label", next === "en" ? "Page" : "페이지");
    if (button) {
      button.setAttribute("aria-pressed", next === "en" ? "true" : "false");
      button.setAttribute("aria-label", next === "en" ? "한국어로 보기" : "View in English");
    }
  }

  if (button) {
    button.addEventListener("click", function () {
      var next = root.lang === "en" ? "ko" : "en";
      apply(next);
      try {
        localStorage.setItem(key, next);
      } catch (e) {}
    });
  }

  var requested = "";
  try {
    requested = new URLSearchParams(window.location.search).get("lang") || "";
  } catch (e) {}
  apply(requested === "en" || requested === "ko" ? requested : root.lang);
})();
