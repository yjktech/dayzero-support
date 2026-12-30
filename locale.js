// Local-only language preferences. No location or analytics requests.
export const LANGUAGE_STORAGE_KEY = "dayzero.language";
export const LANGUAGE_META = {
  ko: { html: "ko", store: "kr", apple: "ko", title: "DayZero — 운동과 체성분을 잇는 로컬 피트니스 트래커", description: "계정 없이 시작하는 iPhone·Apple Watch 피트니스 앱. 운동, 휴식 타이머, 체성분 기록을 기기에 저장하세요." },
  ja: { html: "ja", store: "jp", apple: "ja", title: "DayZero — 筋トレと体組成をつなぐフィットネストラッカー", description: "アカウント登録不要のiPhone・Apple Watch向けフィットネスアプリ。トレーニング、休憩タイマー、体組成を端末に記録。" },
  en: { html: "en", store: "us", apple: "en-US", title: "DayZero — Local-first workout and body composition tracker", description: "Track workouts, rest timers, and body composition on iPhone and Apple Watch. No account needed. Your records stay on your devices." },
  zh: { html: "zh-Hant", store: "tw", apple: "zh-Hant", title: "DayZero — 串聯訓練與體組成的本機優先健身記錄工具", description: "無需註冊的 iPhone 與 Apple Watch 健身應用程式。將訓練、休息計時與體組成記錄保存在裝置本機。" }
};
export function normalizeLanguage(value) {
  if (typeof value !== "string") return null;
  const base = value.trim().replaceAll("_", "-").toLowerCase().split("-")[0];
  return Object.hasOwn(LANGUAGE_META, base) ? base : null;
}
export function resolveLanguage({ queryLanguage, savedLanguage, browserLanguages = [] } = {}) {
  return normalizeLanguage(queryLanguage) || normalizeLanguage(savedLanguage) ||
    browserLanguages.map(normalizeLanguage).find(Boolean) || "en";
}
export function getAppStoreUrl(language) {
  const meta = LANGUAGE_META[normalizeLanguage(language) || "en"];
  // Use the storefront that supports the selected web language. Apple still
  // controls native storefront, account region, metadata fallback and availability.
  return "https://apps.apple.com/" + meta.store + "/app/dayzero/id6852669667?l=" + meta.apple;
}

export const ACCESSIBILITY_LABELS = {
  ko: ["DayZero 홈", "주요 메뉴", "언어 선택", "핵심 사양", "앱 화면 선택", "Apple Watch 실제 화면", "페이지 언어 선택", "트레이닝을 준비하는 운동 선수"],
  ja: ["DayZero ホーム", "メインメニュー", "言語を選択", "主な仕様", "アプリ画面を選択", "Apple Watchの実際の画面", "ページの言語を選択", "トレーニングの準備をするアスリート"],
  en: ["DayZero home", "Main navigation", "Choose language", "Key features", "Choose an app screen", "Actual Apple Watch screens", "Choose page language", "An athlete preparing to train"],
  zh: ["DayZero 首頁", "主要選單", "選擇語言", "主要規格", "選擇應用程式畫面", "Apple Watch 實際畫面", "選擇頁面語言", "準備訓練的運動員"]
};
