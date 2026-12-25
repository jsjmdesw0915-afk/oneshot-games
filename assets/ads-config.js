/* ============================================================
   원샷 아케이드 광고 설정 — 이 파일 하나만 고치면 됩니다.
   ------------------------------------------------------------
   ▶ 애드센스 승인 후 켜는 방법
     1) enabled: true
     2) client: "ca-pub-XXXXXXXXXXXXXXXX"   ← 본인 퍼블리셔 ID
     3) slots: 애드센스 '광고 → 광고 단위' 에서 만든
        data-ad-slot 번호를 슬롯 이름별로 넣기 (비워 두면 그 자리는 숨김)
     4) 저장소 루트의 ads.txt 도 같은 퍼블리셔 ID로 채우기

   ▶ 승인 전(기본값 enabled: false)
     - 광고 스크립트를 전혀 불러오지 않고, 화면에도 아무것도 표시되지 않습니다.
     - 미리 자리만 보고 싶으면 showPlaceholder: true 로 바꾸세요.
        (점선 박스로 자리만 보여 주며, 실제 광고 코드는 없습니다.)

   ※ 남의 퍼블리셔 ID나 가짜 광고 코드는 넣지 마세요.
      XXXX 가 남아 있는 동안에는 enabled 가 true 여도 광고가 켜지지 않습니다.
   ============================================================ */
window.ONESHOT_ADS = {
  enabled: false,
  showPlaceholder: false,
  client: "ca-pub-XXXXXXXXXXXXXXXX",
  slots: {
    portalTop: "0000000000",
    portalBottom: "0000000000",
    strikerBottom: "0000000000",
    dunkerBottom: "0000000000",
    guideTop: "0000000000",
    guideBottom: "0000000000"
  }
};
