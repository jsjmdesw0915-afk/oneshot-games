/* ============================================================
   원샷 아케이드 광고 슬롯 로더
   - [data-ad-slot="이름"] 컨테이너를 찾아, ads-config.js 값이
     채워졌을 때만 AdSense <ins> 를 넣고 스크립트를 불러옵니다.
   - 설정이 꺼져 있으면 아무것도 하지 않습니다(콘솔 에러 0, 요청 0).
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.ONESHOT_ADS || {};
  var client = String(cfg.client || "");
  var hasRealClient = /^ca-pub-\d{10,}$/.test(client);
  var enabled = !!cfg.enabled && hasRealClient;
  var loaderUrl = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(client);

  function placeholders(slots) {
    for (var i = 0; i < slots.length; i++) {
      var el = slots[i];
      el.removeAttribute("hidden");
      el.classList.add("ad-placeholder");
      if (!el.textContent.trim()) el.textContent = "광고 자리 (AdSense 승인 후 표시)";
    }
  }

  function loadScriptOnce() {
    if (document.querySelector("script[data-oneshot-adsense]")) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = loaderUrl;
    s.crossOrigin = "anonymous";
    s.setAttribute("data-oneshot-adsense", "1");
    document.head.appendChild(s);
  }

  function activate(slots) {
    var slotsCfg = cfg.slots || {};
    var pushed = false;
    for (var i = 0; i < slots.length; i++) {
      var el = slots[i];
      var key = el.getAttribute("data-ad-slot");
      var slotId = slotsCfg[key];
      if (!slotId || !/^\d{6,}$/.test(String(slotId))) continue; // 번호 미입력 슬롯은 숨김 유지
      el.removeAttribute("hidden");
      el.classList.add("ad-active");
      var ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.setAttribute("data-ad-client", client);
      ins.setAttribute("data-ad-slot", String(slotId));
      ins.setAttribute("data-ad-format", el.getAttribute("data-ad-format") || "auto");
      ins.setAttribute("data-full-width-responsive", "true");
      el.appendChild(ins);
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed = true;
      } catch (e) { /* 광고 로더가 아직 준비되지 않았으면 로더가 나중에 처리 */ }
    }
    if (pushed) loadScriptOnce();
    return pushed;
  }

  function init() {
    var slots = document.querySelectorAll("[data-ad-slot]");
    if (!slots.length) return;
    if (!enabled) {
      if (cfg.showPlaceholder) placeholders(slots);
      return;
    }
    loadScriptOnce();
    activate(slots);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
