# 원샷 아케이드 — 무료 웹배포 · 광고 준비 패키지 배포 가이드

원샷 스트라이커 v11과 원샷 슬램덩크 v7을 **무료 정적 호스팅(GitHub Pages / Cloudflare Pages)** 에 올리고, 나중에 **Google AdSense · 쿠팡파트너스 · 카카오 애드핏** 광고를 붙일 수 있도록 만든 웹 패키지입니다.

> 이 폴더는 미니앱 원본(`games/oneshot-striker/index.html`, `games/oneshot-dunker/index.html`)을 **복사해서** 만든 별도 배포용 사본입니다. 원본 소스와 스토어 라이브 버전은 건드리지 않았습니다.

---

## 1. 폴더 구성

```
oneshot-games/
├── index.html                ← 원샷 아케이드(가칭) 포털 (게임 카드 · 조작법 · 업데이트 노트)
├── guide.html                ← 두 게임 상세 공략 · 조작 가이드 · FAQ
├── privacy.html              ← 개인정보처리방침 초안 (한국어)
├── terms.html                ← 이용약관 초안 (한국어)
├── ads.txt                   ← AdSense 승인 후 퍼블리셔 ID로 채우는 템플릿
├── robots.txt                ← 검색 로봇 허용
├── favicon.svg               ← 사이트 아이콘
├── .nojekyll                 ← GitHub Pages 에서 Jekyll 처리 생략
├── README-배포가이드.md       ← 이 문서
├── assets/
│   ├── style.css             ← 포털·가이드·약관 공용 스타일 (모바일/데스크톱 반응형)
│   ├── ads.css               ← 광고 슬롯 스타일 (기본 숨김)
│   ├── ads-config.js         ← ★ 광고 설정 파일 (승인 후 여기만 켜면 됨)
│   └── ads.js                ← 광고 슬롯 로더 (ads-config.js 값이 채워졌을 때만 AdSense 삽입)
├── striker/
│   └── index.html            ← 원샷 스트라이커 v11 복사본 + OG 메타 · 홈 링크 · 광고 슬롯 자리
└── dunker/
    └── index.html            ← 원샷 슬램덩크 v7 복사본 + OG 메타 · 홈 링크 · 광고 슬롯 자리
```

### 기본 동작 원칙 (광고)

- `assets/ads-config.js` 의 `enabled` 는 기본 `false` 입니다. 이 상태에서는 **광고 스크립트를 불러오지 않고, 화면에 아무 표시도 나오지 않습니다.**
- 남의 퍼블리셔 ID나 가짜 광고 코드는 들어 있지 않습니다. `ca-pub-XXXXXXXXXXXXXXXX`, `0000000000` 은 모두 자리 표시용 플레이스홀더입니다.
- 승인 후 `ads-config.js` 에 **본인 퍼블리셔 ID와 광고 단위 번호만 넣고 `enabled: true`** 로 바꾸면 각 슬롯에 광고가 자동으로 켜집니다.

---

## 2. 5분 배포 순서

### 방법 A — GitHub Pages (웹 브라우저에서 5분)

1. GitHub에 로그인 → 오른쪽 위 **+ → New repository**.
2. Repository name: `oneshot-games` · 공개 범위: **Public** → **Create repository**.
3. 저장소 화면의 **uploading an existing file** 링크를 누르고, 이 폴더(`oneshot-games/`)의 **안쪽 파일 전체**를 끌어다 놓습니다.
   - `index.html`, `guide.html`, `privacy.html`, `terms.html`, `ads.txt`, `robots.txt`, `favicon.svg`, `.nojekyll`, `README-배포가이드.md`, `assets/`, `striker/`, `dunker/` 가 모두 올라가야 합니다.
   - 폴더를 통째로 드래그하면 하위 폴더(`assets/`, `striker/`, `dunker/`)도 함께 올라갑니다.
   - `.nojekyll` 이 숨김 파일이라 웹 업로드가 어렵다면, 없어도 동작에는 문제없습니다(이 패키지에는 Jekyll이 무시하는 이름의 파일이 없습니다).
4. Commit message 입력 → **Commit changes**.
5. 저장소 상단 **Settings → Pages** → Build and deployment
   - Source: **Deploy from a branch**
   - Branch: **main** / 폴더: **/ (root)** → **Save**.
6. 1~2분 뒤 아래 주소가 열립니다.
   - `https://<깃허브-아이디>.github.io/oneshot-games/`
   - `https://<깃허브-아이디>.github.io/oneshot-games/striker/`
   - `https://<깃허브-아이디>.github.io/oneshot-games/dunker/`
   - `https://<깃허브-아이디>.github.io/oneshot-games/guide.html`

#### 방법 B — git 명령으로 푸시 (같은 결과, 1분)

```bash
cd oneshot-games            # 이 폴더로 이동
git init
git add .
git commit -m "원샷 아케이드 웹배포"
git branch -M main
git remote add origin https://github.com/<깃허브-아이디>/oneshot-games.git
git push -u origin main
```

푸시한 뒤 방법 A의 5~6번(Pages 설정)만 해 주면 됩니다.
이후 수정할 때는 `git add . && git commit -m "..." && git push` 만 하면 1~2분 안에 자동 반영됩니다.

> **주의**: `tmp/` 폴더나 개인 메모 파일은 이 저장소에 올리지 마세요. 배포에 필요한 파일은 이 폴더 안의 것뿐입니다.

### 방법 C — Cloudflare Pages (무료 · 커스텀 도메인 연결이 쉬움)

**직접 업로드(명령 한 줄):**

```bash
cd oneshot-games
npx wrangler pages deploy . --project-name oneshot-games
```

처음 실행하면 Cloudflare 로그인(브라우저)을 요청합니다. Build command는 없음(정적 파일), 출력 디렉터리는 현재 폴더(`.`)입니다.
배포 후 `https://oneshot-games.pages.dev/` 주소가 나옵니다.

**Git 연동(권장 · 푸시하면 자동 배포):**

1. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git**.
2. GitHub 저장소 `oneshot-games` 선택 → Build settings에서
   - Framework preset: **None**
   - Build command: *(비워 두기)*
   - Build output directory: **`/`**
3. **Save and Deploy** → `https://oneshot-games.pages.dev/` 생성.
4. 이후 GitHub에 푸시할 때마다 자동 재배포됩니다.

### 커스텀 도메인 연결 (광고를 붙일 거라면 강력 권장)

1. 도메인 구입(가비아 · Cloudflare Registrar · Namecheap 등) → 예: `oneshot-arcade.com`.
2. **Cloudflare Pages**: 프로젝트 → Custom domains → Set up a custom domain → 도메인 입력 → DNS 안내 따라 레코드 추가(CNAME `@`/`www` → `oneshot-games.pages.dev`). HTTPS 자동 발급.
3. **GitHub Pages**: 저장소 → Settings → Pages → Custom domain 에 도메인 입력 → 저장.
   - GitHub Pages는 루트 도메인(`oneshot-arcade.com`)에 저장소 루트를 바로 연결합니다. 그때 `ads.txt` 는 `https://oneshot-arcade.com/ads.txt` 에서 열려야 정상입니다.
   - 하위 경로로 운영하려면 `https://oneshot-arcade.com/oneshot-games/` 처럼 커스텀 도메인의 하위 경로에 두면 ads.txt 가 루트에서 안 열리므로, **도메인 루트에 배포하는 구성**을 권장합니다.
   - 도메인 연결 후 `index.html`, `guide.html`, `striker/index.html`, `dunker/index.html` 의 주석 처리된 `og:url` 을 실제 주소로 바꿔 주세요.

---

## 3. 광고 적용 체크리스트

### 3-1. 커스텀 도메인을 권장하는 이유 (먼저 읽어 주세요)

| 이유 | 설명 |
|---|---|
| `ads.txt` 위치 | AdSense는 **사이트 루트 도메인**(`https://도메인/ads.txt`)에서만 ads.txt를 찾습니다. `아이디.github.io/oneshot-games/ads.txt` 같은 하위 경로 파일은 인식되지 않습니다. |
| 도메인 소유권 | `github.io` 는 GitHub가 소유한 공용 플랫폼 도메인입니다. AdSense는 "내가 소유한 사이트"를 기준으로 사이트를 추가하므로, 커스텀 도메인이 있으면 승인이 수월합니다. |
| 심사·신뢰도 | 쿠팡파트너스·카카오 애드핏 등 다른 광고도 사이트 심사 시 자체 도메인이 유리합니다. |
| 검색·공유 | OG 미리보기, 검색 노출, 기억하기 쉬운 주소 면에서도 이득입니다. |

> 커스텀 도메인 없이 `*.github.io/oneshot-games/` 로 먼저 공개해 두고, 광고 신청 직전에 도메인을 연결해도 됩니다.

### 3-2. Google AdSense 체크리스트

**준비 단계 (승인 신청 전)**

- [ ] 커스텀 도메인을 연결했다. (권장: 도메인 루트에 배포)
- [ ] 포털(`index.html`), 가이드(`guide.html`), 개인정보처리방침(`privacy.html`), 이용약관(`terms.html`) 이 모두 열리고, 가이드에 충분한 읽을거리가 있는지 확인했다.
- [x] 문의 이메일을 **실제 문의 이메일**(`jsjmdesw0915@gmail.com`)로 교체했다. (`index.html`, `guide.html`, `privacy.html`, `terms.html`)
- [ ] `privacy.html`, `terms.html` 끝의 "초안" 안내 문구 중 사업자 정보 등 남은 부분을 실제 운영 기준에 맞게 다듬었다. (문의 이메일 문구는 반영 완료)
- [ ] 사이트에 불법·성인·도박 콘텐츠가 없다. (이 패키지에는 없습니다)

**사이트 추가 & 소유권 확인**

- [ ] [adsense.google.com](https://adsense.google.com) → **사이트 → 사이트 추가** → 도메인 입력(예: `oneshot-arcade.com`) → 소유권 확인 방법 선택.
- [ ] **확인용 코드 방식**: 애드센스가 준 코드를
  `index.html`, `guide.html`, `striker/index.html`, `dunker/index.html` 의 `<head>` 에 있는
  `<!-- ADSENSE_VERIFY_CODE_HERE ... -->` 자리에 붙여 넣고 다시 배포.
  ```html
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
  ```
  (승인 전에는 `ads-config.js` 가 꺼져 있으므로 위 확인 코드만 수동으로 들어갑니다. 승인 후에는 그대로 두어도 됩니다.)
- [ ] **ads.txt 방식**: `ads.txt` 맨 아래 주석을 풀어 `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` 를 실제 ID로 채우고, **커스텀 도메인 루트**에 배포해 `https://도메인/ads.txt` 에서 그 줄이 보이는지 확인.
- [ ] **검토 요청** → 보통 며칠(길게는 2주) 걸립니다.

**승인 후 광고 켜기**

- [ ] AdSense → **광고 → 광고 단위별 → 디스플레이 광고** → 반응형 광고 단위를 만든다.
  - 슬롯 용도별로 만들면 관리가 쉽습니다: `portalTop`, `portalBottom`, `strikerBottom`, `dunkerBottom`, `guideTop`, `guideBottom` (6개).
  - 하나만 만들어 모든 슬롯에 같은 번호를 넣어도 동작합니다.
- [ ] 각 광고 단위의 **`data-ad-slot` 숫자**를 복사 → `assets/ads-config.js` 의 `slots` 에 입력.
- [ ] 같은 파일에서 `client: "ca-pub-내ID"`, `enabled: true` 로 변경 → 커밋·푸시.
- [ ] 배포 주소를 열어 광고 영역(상단/하단)에 "광고" 라벨과 함께 배너가 뜨는지 확인. (AdSense "광고 검토 중" 상태로 몇 시간 비어 있을 수 있습니다)
- [ ] AdSense → 사이트 → ads.txt 상태가 "승인됨"으로 바뀌었는지 확인.
- [ ] 광고 위치는 포털 상·하단, 가이드 상·하단, 게임의 **기록·리그 탭 하단**뿐입니다. 플레이 화면 한가운데에는 광고가 끼어들지 않습니다.

> **정책 주의**: "광고를 눌러 주세요", "클릭하면 응원" 같은 클릭 유도 문구를 넣지 말고, 광고와 게임 버튼이 붙어 보이지 않게 하세요. 이 패키지는 그 원칙에 맞춰 슬롯을 배치했습니다.

### 3-3. 쿠팡파트너스 체크리스트 (제휴 링크)

- [ ] [partners.coupang.com](https://partners.coupang.com) 가입 → 활동 신청 → 내 사이트 주소 등록(커스텀 도메인 권장) → 승인 대기.
- [ ] 승인 후 **링크 생성(배너/텍스트 링크)** 에서 쿠팡 파트너스 배너 코드를 복사.
- [ ] 붙이는 위치(권장: 포털 하단 또는 가이드 하단의 광고 슬롯 자리)
  - `index.html` 의 `data-ad-slot="portalBottom"` `<aside>` **안**에 배너 코드를 넣고, `hidden` 속성을 지우면 바로 보입니다. (AdSense와 함께 쓸 경우 AdSense 슬롯은 그대로 두고, 그 아래 `<aside>` 를 하나 더 만들어 배치하는 편이 깔끔합니다.)
  - 스포츠 용품·운동화·보충제 등 게임 주제와 관련된 상품이 자연스럽습니다.
- [ ] **필수 표기**: 쿠팡 파트너스 활동 고지 문구를 페이지에 넣습니다.
  > 이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
- [ ] 쿠팡 링크는 게임 플레이 화면(버튼 옆)이 아니라 **콘텐츠 영역**에만 배치하고, 클릭을 유도하는 표현은 쓰지 않습니다.

### 3-4. 카카오 애드핏(AdFit) 체크리스트 (국내 배너 광고)

- [ ] [adfit.kakao.com](https://adfit.kakao.com) → **매체 등록**(웹사이트) → 사이트 주소·카테고리 입력 → 심사 요청.
- [ ] 승인 후 **광고 단위 생성** → 발급된 스크립트 코드(`<ins class="kakao_ad_area" ...>` + `//t1.daumcdn.net/kas/static/ba.min.js`)를 복사.
- [ ] 붙이는 위치: `index.html`, `guide.html` 의 `data-ad-slot` `<aside>` 안(AdSense와 동시에 쓰지 않을 슬롯에만), 또는 게임 화면 아래 고정 배너 대신 **기록·리그 탭 하단** 슬롯 자리.
  - 예: `<aside ... hidden>` 의 `hidden` 을 지우고 내부에 발급 코드를 붙여넣으면 해당 자리에 애드핏 배너가 표시됩니다.
  - 카카오 애드핏은 `assets/ads.js` 를 거치지 않고 발급 코드를 직접 붙이면 됩니다.
- [ ] 애드핏·애드센스 동시 게재 가능 여부, 배너 크기(320×100, 320×50, 300×250 등), 금지 행위는 **가입 시점의 최신 약관·정책**을 확인해 주세요.
- [ ] 매체 심사 시 사이트 접속·콘텐츠 확인이 필요하니, 도메인 연결 후 신청하는 것을 권장합니다.

### 광고 네트워크 비교 (참고)

| 구분 | Google AdSense | 쿠팡파트너스 | 카카오 애드핏 |
|---|---|---|---|
| 방식 | 노출·클릭 기반 배너 | 제휴 링크 성과형(수수료) | 노출·클릭 기반 배너 |
| 승인 난이도 | 까다로운 편(콘텐츠·도메인) | 비교적 쉬움 | 보통 |
| 필요 조건 | 커스텀 도메인 권장 · ads.txt | 사이트 승인 · 필수 고지 문구 | 매체 심사 |
| 이 패키지에서 붙일 곳 | `ads-config.js` 만 켜면 자동 | 광고 슬롯 `<aside>` 안에 코드 직접 | 광고 슬롯 `<aside>` 안에 코드 직접 |

---

## 4. 승인 후 바꿀 파일 · 위치 (딱 3곳)

### ① `assets/ads-config.js` — 광고 켜기

```js
window.ONESHOT_ADS = {
  enabled: true,                                   // ← false → true
  showPlaceholder: false,
  client: "ca-pub-1234567890123456",               // ← 본인 퍼블리셔 ID
  slots: {
    portalTop:    "1111111111",                    // ← 광고 단위 data-ad-slot 번호
    portalBottom: "2222222222",
    strikerBottom:"3333333333",
    dunkerBottom: "4444444444",
    guideTop:     "5555555555",
    guideBottom:  "6666666666"
  }
};
```

- 번호를 비워 두거나 `0000000000` 그대로 둔 슬롯은 자동으로 숨겨집니다. (`ca-pub-XXXXXXXXXXXXXXXX` 가 남아 있으면 `enabled: true` 라도 켜지지 않습니다.)
- 미리 자리만 보고 싶으면 `showPlaceholder: true` → 점선 박스로 슬롯 위치만 표시합니다.

### ② `ads.txt` — 퍼블리셔 ID 등록

맨 아래 주석 줄을 풀어서 실제 ID로 저장합니다. (**커스텀 도메인 루트**에서 열려야 함)

```
google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
```

### ③ 각 페이지 `<head>` 의 `ADSENSE_VERIFY_CODE_HERE` — 확인용 코드

`index.html`, `guide.html`, `striker/index.html`, `dunker/index.html` 각각의 `<head>` 에 있는 주석 자리에 애드센스 확인용 `<script>` 를 붙여 넣습니다. (소유권 확인만 ads.txt로 한 경우에는 생략 가능)

```html
<!-- ADSENSE_VERIFY_CODE_HERE: 애드센스 사이트 확인용 <script> 코드를 붙여 넣는 자리 -->
```

### 함께 바꾸면 좋은 곳

- 문의 이메일: `jsjmdesw0915@gmail.com` — 반영 완료 (`index.html`, `guide.html`, `privacy.html`, `terms.html`)
- `<!-- OG 주소 ... -->` 주석 속 `og:url` → 실제 배포 주소 (`index.html`, `guide.html`, `striker/index.html`, `dunker/index.html`)
- `privacy.html` · `terms.html` 끝의 "초안" 안내 문구 → 운영 기준에 맞게 수정
- (선택) 대표 이미지 `og-image.png`(1200×630)를 만들어 각 페이지 head에 `<meta property="og:image" content="https://도메인/og-image.png">` 추가

---

## 5. 배포 전 점검 체크리스트

- [ ] `index.html`, `striker/`, `dunker/`, `guide.html`, `privacy.html`, `terms.html` 이 모두 열린다.
- [ ] 브라우저 개발자 도구 콘솔에 에러가 없다. (광고가 꺼져 있으면 외부 요청도 0건)
- [ ] 스트라이커: 슛 버튼(또는 골대)을 누르면 게이지가 뜨고 슛이 나간다.
- [ ] 슬램덩크: 슛 버튼을 누르면 게이지가 뜨고 슛이 나간다.
- [ ] 게임 기록이 새로고침 후에도 남는다. (저장 키 `os_*`, `od_*`)
- [ ] 게임 페이지의 `← 아케이드 홈` 링크와 은퇴/시즌 종료 모달의 홈 링크가 `../` 로 돌아온다.
- [ ] 개인정보(이름·전화번호·이메일·가족 이름 등)와 앱 내부 전용 링크가 파일에 없다.
  (배포용 변환 과정에서 앱 전용 링크는 모두 제거하고 `../` 아케이드 홈 링크로 바꿨습니다. 푸시 후 GitHub 저장소 검색으로 이름·연락처가 섞여 있지 않은지 한 번 더 확인해 주세요.)

---

## 6. 원본 게임을 새 버전으로 고칠 때

원본 미니앱(`games/oneshot-striker/index.html`, `games/oneshot-dunker/index.html`)을 업데이트했다면, 이 배포본은 자동으로 따라오지 않습니다. 아래 4가지 "웹 배포용 보정"을 다시 적용해야 합니다.

1. `<head>` 의 `<title>` 뒤에 설명·OG·`favicon`·`ads.css`·`ads-config.js`·`ads.js`·추가 `<style>` 블록 넣기
2. 앱 전용 업데이트 요청 링크(`prompt` 스킴)를 `../` 아케이드 홈 링크로 교체 (스트라이커)
3. 기록·리그 탭 하단에 `data-ad-slot` 광고 슬롯 `<aside>` 추가
4. 은퇴/시즌 종료 모달에 `← 아케이드 홈으로` 링크 추가

> 게임 로직과 `localStorage` 키(`os_*`, `od_*`)는 원본 그대로라서, 복사본을 새 버전으로 바꿔 끼워도 기존 유저 기록은 유지됩니다.
