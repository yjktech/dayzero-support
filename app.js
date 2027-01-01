import { ACCESSIBILITY_LABELS, LANGUAGE_META, LANGUAGE_STORAGE_KEY, normalizeLanguage, resolveLanguage, getAppStoreUrl } from "./locale.js?v=20261230-locale1";

const TRANSLATIONS = {
  ko: {
    skip: "본문으로 건너뛰기",
    nav_screens: "화면 미리보기",
    nav_watch: "Apple Watch",
    nav_privacy: "로컬 저장",
    nav_support: "지원",
    nav_cta: "무료 다운로드",
    hero_status: "iOS 17+ · Apple Watch · App Store 1.0 출시",
    hero_title: '<span class="hero-line">오늘의 한 세트가</span><span class="hero-line"><span class="accent-text">목표 D-Day</span>를 앞당깁니다.</span>',
    hero_lead: "회원가입도, 구독 유도도 없이 바로 시작하는 로컬 퍼스트 피트니스 트래커. iPhone과 Apple Watch에서 세트·중량·휴식 타이머와 체성분 기록을 하나의 흐름으로 연결합니다.",
    hero_primary: "App Store에서 다운로드",
    hero_secondary: "앱 화면 살펴보기",
    store_note: "iPhone에서 무료로 시작하세요. 다운로드 가능 여부는 국가·지역에 따라 다릅니다.",
    fact_free: "1.0 무료 배포",
    fact_local: "계정 불필요 · 기기 저장",
    fact_lang: "4개 언어 실시간 전환",
    stage_title: "운동 전 계획부터 기록·회복까지, 네 화면이면 충분합니다.",
    stage_desc: "실제 1.0 빌드 화면을 직접 눌러 전환하며 핵심 흐름을 확인하세요.",
    tab_home_t: "D-Day 대시보드 & 오늘의 루틴",
    tab_home_b: "홈",
    tab_home_d: "목표까지 남은 D-Day, 체중·체지방률·골격근량 요약, 10초 컨디션 체크인을 한눈에 확인하고 바로 오늘의 루틴을 시작합니다.",
    tab_workout_t: "한 손 세트 기록 & 스냅 중량 조절",
    tab_workout_b: "트래킹",
    tab_workout_d: "0.25kg~2kg 스냅 단위와 길게 눌러 슬라이드하는 조작으로 세트 중량과 횟수를 빠르게 입력하고, 완료 체크 시 햅틱 피드백과 휴식 타이머가 작동합니다.",
    tab_calendar_t: "운동 캘린더 & 근육 부위별 쿨타임",
    tab_calendar_b: "회복",
    tab_calendar_d: "웨이트·헬스장 외 운동·체성분 기록을 날짜별로 모아 보고, 전면·후면 인체 맵으로 부위별 회복 상태와 휴식 잔여일을 확인합니다.",
    tab_guide_t: "체형별 달성 가이드 & 체성분 기록",
    tab_guide_b: "가이드",
    tab_guide_d: "원하는 목표 체형에 맞춘 전용 분할 루틴을 확인하고, 체중·체지방률·골격근량과 선택 정밀 항목을 수동 입력해 변화 추이를 관리합니다.",
    cap_home: "홈 대시보드 · D-Day & 오늘의 루틴",
    cap_workout: "실시간 트래킹 · 세트 & 스냅 중량 조절",
    cap_calendar: "운동 캘린더 · 부위별 쿨타임 회복 맵",
    cap_guide: "목표 체형 달성 가이드 · 전용 분할 루틴",
    bento_title: "헬스장 안에서도, 손목 위에서도 끊김 없이.",
    bento_watch_tag: "Apple Watch 동반 앱",
    bento_watch_t: "스마트폰을 주머니에 둔 채, 손목에서 바로 세트 완료.",
    bento_watch_d: "iPhone에서 설정한 오늘의 루틴과 언어가 Apple Watch로 그대로 동기화됩니다. 디지털 크라운과 큰 터치 버튼으로 중량·횟수를 조절하고 세트를 완료하세요.",
    watch_cap_1: "루틴 시작",
    watch_cap_2: "중량 · 횟수 조절",
    watch_cap_3: "세트 완료",
    bento_lang_tag: "4개 언어 완벽 지원",
    bento_lang_t: "앱 내 설정에서 즉시 언어 전환.",
    bento_lang_d: "UI, 운동 이름, 가이드, 날짜 형식, Apple Watch 화면까지 4개 언어로 연동됩니다. 아래 버튼으로 이 페이지도 직접 전환해 보세요.",
    locale_sample_label: "날짜 · 워치 연동 미리보기",
    locale_sample_date: "2026년 12월 28일 · KR",
    bento_inbody_tag: "체성분 기록 및 추이",
    bento_inbody_t: "체중·체지방률·골격근량을 날짜별로.",
    bento_inbody_d: "과거 측정 날짜 수정부터 체수분·내장지방·기초대사량 선택 입력까지 지원하며, 두 번 이상 기록하면 변화 추이 그래프가 그려집니다.",
    bento_priv_tag: "로컬 퍼스트 프라이버시",
    bento_priv_t: "계정 가입 없음. 서버 수집 없음. 광고 없음.",
    bento_priv_d: "체성분 수치와 운동 기록은 오직 내 iPhone과 페어링된 Apple Watch에만 보관됩니다. 위치 권한도 주변 헬스장 검색 시에만 선택적으로 사용하며, 권한 없이도 모든 기본 기능을 이용할 수 있습니다.",
    spec_1_k: "데이터 저장",
    spec_1_v: "기기 내 로컬 저장 · 설정에서 언제든 초기화",
    spec_2_k: "가격 정책",
    spec_2_v: "1.0 버전 무료 · 인앱 결제 및 광고 없음",
    spec_3_k: "지원 기기",
    spec_3_v: "iOS 17.0 이상 iPhone · watchOS 10.0 이상 Apple Watch",
    launch_kicker: "DAYZERO 1.0 · APP STORE에서 지금 다운로드",
    launch_title: "완벽한 날을 기다리지 마세요. 오늘이 Day Zero입니다.",
    launch_desc: "DayZero 1.0을 App Store에서 무료로 다운로드하세요. 회원가입, 인앱 결제, 광고 없이 iPhone과 Apple Watch에서 운동과 체성분을 기록할 수 있습니다. 제공 여부는 국가·지역에 따라 다릅니다.",
    launch_btn: "App Store에서 무료 다운로드",
    launch_contact: "개발자 이메일 문의",
    disclaimer: "DayZero는 일반적인 피트니스·운동 기록 애플리케이션이며, 의료적 진단·치료 또는 특정 신체 변화 결과를 보장하지 않습니다.",
    foot_support: "고객 지원",
    foot_privacy: "개인정보 처리방침"
  },
  ja: {
    skip: "本文へスキップ",
    nav_screens: "画面プレビュー",
    nav_watch: "Apple Watch",
    nav_privacy: "ローカル保存",
    nav_support: "サポート",
    nav_cta: "無料で入手",
    hero_status: "iOS 17+ · Apple Watch · App Storeで配信中",
    hero_title: '<span class="hero-line">今日の1セットが、</span><span class="hero-line"><span class="accent-text">目標D-Day</span>を近づける。</span>',
    hero_lead: "アカウント登録も課金誘導もなく始められるローカルファーストのフィットネストラッカー。iPhoneとApple Watchでセット・重量・休憩タイマーと体組成記録をひとつにつなぎます。",
    hero_primary: "App Storeからダウンロード",
    hero_secondary: "アプリ画面を見る",
    store_note: "iPhoneで無料ではじめましょう。配信状況は国・地域によって異なります。",
    fact_free: "1.0 無料配信",
    fact_local: "アカウント不要・端末保存",
    fact_lang: "4言語を即座に切替",
    stage_title: "計画から記録、回復管理まで。必要な画面だけをシンプルに。",
    stage_desc: "実際の1.0ビルド画面を切り替えて、日々のワークアウトの流れを確認できます。",
    tab_home_t: "D-Dayダッシュボード＆今日のルーティン",
    tab_home_b: "ホーム",
    tab_home_d: "目標までのD-Day、体重・体脂肪率・骨格筋量、10秒コンディションチェックをひと目で確認し、そのまま今日のメニューを開始できます。",
    tab_workout_t: "片手セット記録＆スナップ重量調整",
    tab_workout_b: "記録",
    tab_workout_d: "0.25kg〜2kgのスナップ単位と長押しスライドで重量・回数を素早く入力。セット完了時の振動フィードバックと休憩タイマーも備えています。",
    tab_calendar_t: "運動カレンダー＆部位別クールタイム",
    tab_calendar_b: "回復",
    tab_calendar_d: "筋トレ・ジム外運動・体組成の履歴を日付ごとに確認。正面・背面のボディマップで各部位の回復状況と休息日数を把握できます。",
    tab_guide_t: "目標体型ガイド＆体組成ログ",
    tab_guide_b: "ガイド",
    tab_guide_d: "目指す体型スタイルに合わせた専用分割メニューを確認し、体重・体脂肪率・骨格筋量や任意の詳細指標を手動入力して推移を残せます。",
    cap_home: "ホーム · D-Day ＆ 今日のルーティン",
    cap_workout: "トレーニング記録 · セット ＆ スナップ重量",
    cap_calendar: "運動カレンダー · 部位別クールタイム",
    cap_guide: "体型別達成ガイド · 専用プログラム",
    bento_title: "ジムの中でも、手首の上でも途切れない体験。",
    bento_watch_tag: "Apple Watch コンパニオン",
    bento_watch_t: "iPhoneをポケットに入れたまま、手首でセット完了。",
    bento_watch_d: "iPhoneで設定した今日のルーティンと言語がApple Watchへそのまま同期。Digital Crownと大きなボタンで重量・回数を調整し、セットを記録できます。",
    watch_cap_1: "ルーティン開始",
    watch_cap_2: "重量・回数調整",
    watch_cap_3: "セット完了",
    bento_lang_tag: "4言語フル対応",
    bento_lang_t: "アプリ設定からいつでも言語切替。",
    bento_lang_d: "UI・種目名・ガイド・日付表記・Apple Watch画面まで4言語に連動します。下のボタンでこのページも切り替えられます。",
    locale_sample_label: "日付・Watch連動プレビュー",
    locale_sample_date: "2026年12月28日 · JP",
    bento_inbody_tag: "体組成の記録と推移",
    bento_inbody_t: "体重・体脂肪率・骨格筋量を日付ごとに管理。",
    bento_inbody_d: "過去日の修正や体水分・内臓脂肪・基礎代謝の任意入力に対応。2回以上記録すると推移グラフが表示されます。",
    bento_priv_tag: "ローカルファースト設計",
    bento_priv_t: "登録不要。サーバー収集なし。広告なし。",
    bento_priv_d: "体組成やトレーニング履歴はiPhoneとペアリング済みApple Watch内のみに保存されます。位置情報も周辺ジム検索時のみ任意で利用し、オフのままでも基本機能を使えます。",
    spec_1_k: "データ保存",
    spec_1_v: "端末内ローカル保存・設定からいつでも初期化可能",
    spec_2_k: "料金",
    spec_2_v: "1.0 無料・アプリ内課金・広告なし",
    spec_3_k: "対応環境",
    spec_3_v: "iOS 17.0以降のiPhone · watchOS 10.0以降のApple Watch",
    launch_kicker: "DAYZERO 1.0 · APP STOREで配信中",
    launch_title: "完璧な日を待たない。今日がDay Zero。",
    launch_desc: "DayZero 1.0をApp Storeから無料でダウンロード。アカウント登録・アプリ内課金・広告なしで、iPhoneとApple Watchからトレーニングと体組成を記録できます。配信状況は国・地域によって異なります。",
    launch_btn: "App Storeで無料ダウンロード",
    launch_contact: "開発者へメールで問い合わせ",
    disclaimer: "DayZeroは一般的なフィットネス記録アプリであり、医療上の診断・治療や特定の身体変化を保証するものではありません。",
    foot_support: "サポート",
    foot_privacy: "プライバシーポリシー"
  },
  en: {
    skip: "Skip to content",
    nav_screens: "Screens",
    nav_watch: "Apple Watch",
    nav_privacy: "Local-first",
    nav_support: "Support",
    nav_cta: "Get the app",
    hero_status: "iOS 17+ · Apple Watch · Available on the App Store",
    hero_title: '<span class="hero-line">Every set today brings</span><span class="hero-line">your <span class="accent-text">D-Day</span> closer.</span>',
    hero_lead: "A local-first workout and body-composition tracker with no account wall and no ads. Log sets, weights, rest timers, and measurements seamlessly across iPhone and Apple Watch.",
    hero_primary: "Download on the App Store",
    hero_secondary: "Explore app screens",
    store_note: "Start for free on iPhone. Availability varies by country and region.",
    fact_free: "Free in v1.0",
    fact_local: "No account · On-device",
    fact_lang: "4 languages built in",
    stage_title: "From plan to active set to recovery — four focused screens.",
    stage_desc: "Switch through actual 1.0 build screenshots to inspect the full daily workflow.",
    tab_home_t: "D-Day Dashboard & Today's Routine",
    tab_home_b: "Home",
    tab_home_d: "See your D-Day countdown, latest weight, body fat, and skeletal muscle summary, log a 10-second check-in, and start today's session immediately.",
    tab_workout_t: "One-Hand Set Tracking & Snap Weights",
    tab_workout_b: "Track",
    tab_workout_d: "Dial weights with configurable 0.25–2 kg snap increments and press-and-slide controls, complete sets with subtle haptics, and run your rest timer automatically.",
    tab_calendar_t: "Workout Calendar & Muscle Cooldown",
    tab_calendar_b: "Recovery",
    tab_calendar_d: "Review strength sessions, non-gym activities, and measurements by date alongside a front-and-back body map tracking muscle group cooldown days.",
    tab_guide_t: "Goal Physique Guide & Body Logs",
    tab_guide_b: "Guide",
    tab_guide_d: "Follow tailored split routines for your chosen training style and manually track weight, body fat, skeletal muscle, and optional precision metrics over time.",
    cap_home: "Home Dashboard · D-Day & Today's Routine",
    cap_workout: "Active Workout · Sets & Snap Weights",
    cap_calendar: "Calendar · Muscle Cooldown Map",
    cap_guide: "Goal Guide · Dedicated Split Program",
    bento_title: "Built for focus on the gym floor and on your wrist.",
    bento_watch_tag: "Apple Watch Companion",
    bento_watch_t: "Leave your iPhone in your pocket. Log every set from your wrist.",
    bento_watch_d: "Today's routine and your selected display language sync directly to Apple Watch. Adjust weight and reps with tactile controls and finish sets without breaking momentum.",
    watch_cap_1: "Start Routine",
    watch_cap_2: "Weight & Reps",
    watch_cap_3: "Complete Set",
    bento_lang_tag: "4 Display Languages",
    bento_lang_t: "Switch language anytime inside Settings.",
    bento_lang_d: "Interface copy, exercise catalog, guides, date formats, and Apple Watch screens all stay in sync. Try switching this page below.",
    locale_sample_label: "Date & Watch sync preview",
    locale_sample_date: "Dec 28, 2026 · EN",
    bento_inbody_tag: "Body Composition History",
    bento_inbody_t: "Track weight, body fat, and muscle by date.",
    bento_inbody_d: "Backdate entries, add optional water, visceral fat, or BMR fields, and visualize trends once you log two or more measurements.",
    bento_priv_tag: "Local-First Privacy",
    bento_priv_t: "No sign-up. No server collection. No ads.",
    bento_priv_d: "Your measurements and workout logs stay strictly on your iPhone and paired Apple Watch. Location access is optional for nearby gym search only — every core feature works without it.",
    spec_1_k: "Storage",
    spec_1_v: "On-device local storage · Reset anytime in Settings",
    spec_2_k: "Pricing",
    spec_2_v: "Free in version 1.0 · No IAP or ads",
    spec_3_k: "Requirements",
    spec_3_v: "iPhone on iOS 17.0+ · Apple Watch on watchOS 10.0+",
    launch_kicker: "DAYZERO 1.0 · AVAILABLE ON THE APP STORE",
    launch_title: "Don't wait for the perfect Monday. Today is Day Zero.",
    launch_desc: "Download DayZero 1.0 for free on the App Store. Track workouts and body composition on iPhone and Apple Watch, with no account, in-app purchases, or ads. Availability varies by country and region.",
    launch_btn: "Download for free on the App Store",
    launch_contact: "Email the Developer",
    disclaimer: "DayZero is a general fitness and workout tracking application and is not intended for medical diagnosis, treatment, or guaranteed physical outcomes.",
    foot_support: "Support",
    foot_privacy: "Privacy Policy"
  },
  zh: {
    skip: "跳至主要內容",
    nav_screens: "畫面預覽",
    nav_watch: "Apple Watch",
    nav_privacy: "本機儲存",
    nav_support: "支援服務",
    nav_cta: "免費下載",
    hero_status: "iOS 17+ · Apple Watch · 已於 App Store 上架",
    hero_title: '<span class="hero-line">今天的每一組訓練，</span><span class="hero-line">都在拉近 <span class="accent-text">目標 D-Day</span>。</span>',
    hero_lead: "無需註冊帳號、無廣告干擾的本機優先健身記錄工具。在 iPhone 與 Apple Watch 之間無縫同步組數、重量、組間休息與體組成變化。",
    hero_primary: "從 App Store 下載",
    hero_secondary: "瀏覽應用程式畫面",
    store_note: "在 iPhone 上免費開始。供應情況依國家或地區而異。",
    fact_free: "1.0 免費使用",
    fact_local: "無需帳號 · 本機儲存",
    fact_lang: "四語即時切換",
    stage_title: "從課表規劃、即時記錄到恢復追蹤，四個核心畫面一次掌握。",
    stage_desc: "點選下方項目，直接切換瀏覽 1.0 實際建置畫面。",
    tab_home_t: "D-Day 儀表板與今日課表",
    tab_home_b: "首頁",
    tab_home_d: "一眼掌握距離目標天數、體重・體脂率・骨骼肌量摘要與 10 秒狀態記錄，隨時展開今日訓練。",
    tab_workout_t: "單手組數記錄與刻度重量調整",
    tab_workout_b: "記錄",
    tab_workout_d: "可自訂 0.25kg～2kg 重量增減單位並支援長按滑動微調，完成組數時搭配震動回饋與休息計時器。",
    tab_calendar_t: "訓練行事曆與各肌群恢復狀態",
    tab_calendar_b: "恢復",
    tab_calendar_d: "依日期回顧重訓、健身房外運動與體組成記錄，並透過正背面肌群圖檢視各部位冷卻休息狀態。",
    tab_guide_t: "目標體態指南與體組成紀錄",
    tab_guide_b: "指南",
    tab_guide_d: "依所選訓練風格檢視專屬分化課表，手動輸入體重、體脂率、骨骼肌量與選填精細指標以追蹤趨勢。",
    cap_home: "首頁儀表板 · D-Day 與今日課表",
    cap_workout: "即時記錄 · 組數與重量刻度調整",
    cap_calendar: "訓練行事曆 · 各肌群冷卻恢復圖",
    cap_guide: "目標體態指南 · 專屬分化課表",
    bento_title: "無論在健身房或抬起手腕，節奏都不中斷。",
    bento_watch_tag: "Apple Watch 隨行應用",
    bento_watch_t: "手機放口袋，直接在手腕完成每一組。",
    bento_watch_d: "iPhone 上的今日課表與語言設定會直接同步至 Apple Watch。透過數位錶冠與大按鈕快速調整重量與次數並標記完成。",
    watch_cap_1: "開始課表",
    watch_cap_2: "調整重量與次數",
    watch_cap_3: "完成組數",
    bento_lang_tag: "支援四種顯示語言",
    bento_lang_t: "在設定中隨時切換語言。",
    bento_lang_d: "介面文字、動作名稱、指南、日期格式與 Apple Watch 畫面全面同步支援四語。點選下方按鈕即可即時切換本頁語言。",
    locale_sample_label: "日期與手錶同步預覽",
    locale_sample_date: "2026年12月28日 · ZH",
    bento_inbody_tag: "體組成記錄與趨勢",
    bento_inbody_t: "按日期記錄體重、體脂率與肌肉量。",
    bento_inbody_d: "支援修改過往測量日期與選填體水分、內臟脂肪及基礎代謝率，記錄兩次以上即自動繪製趨勢圖。",
    bento_priv_tag: "本機優先隱私保護",
    bento_priv_t: "無需註冊・不傳送伺服器・零廣告。",
    bento_priv_d: "所有體組成數值與訓練記錄僅儲存在您的 iPhone 與配對的 Apple Watch 本機。定位權限僅於搜尋附近健身房時選用，不開啟亦可使用所有基本功能。",
    spec_1_k: "資料儲存",
    spec_1_v: "裝置本機儲存・可隨時於設定中重設",
    spec_2_k: "費用說明",
    spec_2_v: "1.0 版本免費・無應用程式內購買與廣告",
    spec_3_k: "相容裝置",
    spec_3_v: "iOS 17.0 以上 iPhone · watchOS 10.0 以上 Apple Watch",
    launch_kicker: "DAYZERO 1.0 · 已於 APP STORE 上架",
    launch_title: "不必等到完美的明天，今天就是 Day Zero。",
    launch_desc: "立即從 App Store 免費下載 DayZero 1.0。無需註冊帳號、無應用程式內購買與廣告，即可在 iPhone 與 Apple Watch 記錄訓練與體組成。供應情況依國家或地區而異。",
    launch_btn: "在 App Store 免費下載",
    launch_contact: "透過電子郵件聯絡開發者",
    disclaimer: "DayZero 為一般健身訓練記錄應用程式，不提供醫療診斷、治療或保證特定體態成果。",
    foot_support: "支援服務",
    foot_privacy: "隱私權政策"
  }
};

let currentLang = "ko";
let currentScreen = "workout";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyLanguage(requestedLang) {
  const lang = normalizeLanguage(requestedLang) || "en";
  const dict = TRANSLATIONS[lang];
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll(".lang-pill, .app-lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const labels = ACCESSIBILITY_LABELS[lang];
  [".brand", ".main-nav", ".lang-switch", ".hero-facts", ".stage-tabs", ".watch-trio", ".app-lang-grid"].forEach((selector, index) => {
    document.querySelector(selector)?.setAttribute("aria-label", labels[index]);
  });
  document.querySelector(".brand-icon")?.setAttribute("alt", "DayZero");
  const imageCaptions = { "iphone_home.png": "cap_home", "iphone_workout.png": "cap_workout", "iphone_calendar.png": "cap_calendar", "iphone_guide.png": "cap_guide", "watch_home.png": "watch_cap_1", "watch_active_set.png": "watch_cap_2", "watch_complete.png": "watch_cap_3", "iphone_inbody.png": "bento_inbody_t" };
  Object.entries(imageCaptions).forEach(([file, key]) => {
    document.querySelectorAll('img[src$="/' + file + '"]').forEach((image) => image.setAttribute("alt", "DayZero · " + dict[key]));
  });
  document.querySelector(".editorial-photo img")?.setAttribute("alt", labels[7]);
  const meta = LANGUAGE_META[lang];
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", meta.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.description);
  document.querySelectorAll("a[data-app-store]").forEach((link) => {
    link.href = getAppStoreUrl(lang);
    link.setAttribute("hreflang", meta.html);
  });
  document.querySelectorAll('a[href*="dayzero-support/support/"], a[href*="dayzero-support/privacy/"]').forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set("lang", lang);
    link.href = url.href;
  });
  updateStageCaption();
}

function updateStageCaption() {
  const capEl = document.getElementById("stage-caption");
  if (!capEl) return;
  const key = `cap_${currentScreen}`;
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ko;
  if (dict[key]) capEl.textContent = dict[key];
}

function selectScreen(screenKey) {
  currentScreen = screenKey;
  document.querySelectorAll(".stage-tab").forEach((tab) => {
    const active = tab.dataset.screen === screenKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-screen-img]").forEach((img) => {
    img.classList.toggle("active", img.dataset.screenImg === screenKey);
  });
  document.querySelectorAll("[data-dot]").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.dot === screenKey);
  });
  updateStageCaption();
}

document.querySelectorAll(".lang-pill, .app-lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const language = normalizeLanguage(btn.dataset.lang);
    if (!language) return;
    applyLanguage(language);
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language); } catch { /* Storage may be disabled. */ }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
  });
});

document.querySelectorAll(".stage-tab").forEach((tab) => {
  tab.addEventListener("click", () => selectScreen(tab.dataset.screen));
});

if (!reducedMotion) {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const tiltStage = document.querySelector("[data-tilt-stage]");
  const mainDevice = document.querySelector("[data-tilt-card]");
  const subDevice = document.querySelector("[data-tilt-card-sub]");
  if (tiltStage && mainDevice && subDevice) {
    tiltStage.addEventListener("pointermove", (e) => {
      const r = tiltStage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      mainDevice.style.transform = `rotateY(${nx * 10}deg) rotateX(${-ny * 8}deg)`;
      subDevice.style.transform = `translate3d(${nx * 10}px, ${ny * 8}px, 24px) rotateY(${nx * 12}deg)`;
    });
    tiltStage.addEventListener("pointerleave", () => {
      mainDevice.style.transform = "";
      subDevice.style.transform = "";
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".section-head, .stage-grid, .bento-card, .launch-panel").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

function updateCopyrightYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-copyright-year]").forEach((el) => {
    el.textContent = year;
  });
}

function selectInitialLanguage() {
  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  let savedLanguage = null;
  try { savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch { /* Optional preference only. */ }
  return resolveLanguage({ queryLanguage, savedLanguage, browserLanguages: navigator.languages?.length ? Array.from(navigator.languages) : [navigator.language] });
}
updateCopyrightYear();
applyLanguage(selectInitialLanguage());
window.addEventListener("languagechange", () => applyLanguage(selectInitialLanguage()));
window.addEventListener("storage", (event) => {
  if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) applyLanguage(selectInitialLanguage());
});
