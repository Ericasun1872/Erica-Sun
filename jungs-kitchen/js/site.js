(function () {
  var root = document.documentElement;
  var button = document.getElementById("lang-toggle");
  var key = "jungs-kitchen-lang";

  function titleFor(lang) {
    var ko = root.getAttribute("data-title-ko");
    var en = root.getAttribute("data-title-en");
    if (ko && en) return lang === "en" ? en : ko;
    return lang === "en"
      ? "Jung's Kitchen · Shoreline"
      : "정가네 반찬 · 쇼어라인";
  }

  function descriptionFor(lang) {
    var ko = root.getAttribute("data-desc-ko");
    var en = root.getAttribute("data-desc-en");
    if (ko && en) return lang === "en" ? en : ko;
    return lang === "en"
      ? "Jung's Kitchen in Shoreline, Washington. Banchan, kimbap, and catering. Payment is in the shop. 15021 Aurora Ave N. Closed Tuesday, 10:00 AM–7:00 PM."
      : "워싱턴주 쇼어라인의 정가네 반찬. 집반찬, 김밥, 캐이터링. 결제는 가게에서 합니다. 15021 Aurora Ave N, Shoreline, WA 98133. 화요일 휴무, 오전 10시–오후 7시.";
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function applyAlts(lang) {
    var images = document.querySelectorAll("[data-alt-ko][data-alt-en]");
    for (var i = 0; i < images.length; i++) {
      var img = images[i];
      img.setAttribute("alt", lang === "en" ? img.getAttribute("data-alt-en") : img.getAttribute("data-alt-ko"));
    }
  }

  function apply(lang) {
    var next = lang === "en" ? "en" : "ko";
    var title = titleFor(next);
    var description = descriptionFor(next);
    root.lang = next;
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    applyAlts(next);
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
