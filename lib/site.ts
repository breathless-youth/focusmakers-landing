/**
 * 정식 URL. Vercel 이 프로덕션 도메인을 자동으로 넣어 주므로 커스텀 도메인을
 * 붙여도 코드를 고칠 필요가 없다. sitemap·robots·canonical·OG 이미지가 이 값을
 * 쓰기 때문에 틀리면 검색엔진이 엉뚱한 주소를 정본으로 인식한다.
 */
const PRODUCTION_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://focusmakers-landing.vercel.app";

/**
 * 링크 미리보기의 페이지 공통 값. Next 는 자식 page 의 openGraph 가 부모 layout 의
 * 것을 병합이 아니라 통째로 갈아치우므로, url 을 지정하는 페이지는 이 값도 함께
 * 펼쳐 넣어야 한다 — 안 그러면 og:type·site_name·locale 이 조용히 사라진다.
 */
export const OG_COMMON = {
  type: "website",
  siteName: "포메(FocusMakers)",
  locale: "ko_KR",
} as const;

/**
 * 약관 제20조에 싣는 사업자 정보. 사업자등록증과 통신판매업 신고증의 값이다.
 * 하나라도 비면 `BusinessInfoTable`이 프로덕션 빌드를 멈춘다.
 */
export const BUSINESS = {
  name: "포커스메이커스",
  representative: "권상재",
  address: "경상남도 김해시 삼안로310번길 11-20, 503호(삼방동, 명보그린빌)",
  registrationNumber: "154-08-03955",
  mailOrderNumber: "제2026-경남김해-1410호",
  phone: "010-2480-9588",
} as const;

/**
 * 2026년 11월 23일 시행 약관·방침 개정의 날짜와 주소
 *
 * 이미 시행한 개정이라 값을 고치지 않는다.
 * 그때의 공지 페이지와 이전 판 페이지가 이 값을 읽는다.
 */
export const LEGAL_REVISION_20261123 = {
  noticeDate: "2026년 11월 16일",
  effectiveDate: "2026년 11월 23일",
  // 판을 고르는 기준 시각이다. 시간대(+09:00)를 빼면 서버가 UTC로 읽어 9시간 늦게 바뀐다
  effectiveAt: "2026-11-23T00:00:00+09:00",
  previousEffectiveDate: "2026년 11월 14일",
  previousLastDate: "2026년 11월 22일",
  noticePath: "/notice/2026-11-23",
  termsPath: "/terms/2026-11-23",
  privacyPath: "/privacy/2026-11-23",
  previousTermsPath: "/terms/2026-11-14",
  previousPrivacyPath: "/privacy/2026-11-14",
} as const;

/**
 * 2026년 12월 18일 시행 개인정보처리방침 개정의 날짜와 주소
 *
 * 웹 브라우저 쿠키를 알리는 방침만의 개정이라 이용약관에는 이 판이 없다.
 * 12월 24일 개정보다 먼저 시행되어 방침은 11월 23일판, 12월 18일판, 12월 24일판 순서로 바뀐다.
 * 방침 쪽에서는 이 판이 12월 24일판의 이전 판이고, 약관 쪽 이전 판은 그대로 11월 23일판이다.
 */
export const PRIVACY_REVISION_20261218 = {
  noticeDate: "2026년 12월 11일",
  effectiveDate: "2026년 12월 18일",
  // 판을 고르는 기준 시각이다. 시간대(+09:00)를 빼면 서버가 UTC로 읽어 9시간 늦게 바뀐다
  effectiveAt: "2026-12-18T00:00:00+09:00",
  lastDate: "2026년 12월 23일",
  previousEffectiveDate: "2026년 11월 23일",
  previousLastDate: "2026년 12월 17일",
  noticePath: "/notice/2026-12-18",
  privacyPath: "/privacy/2026-12-18",
  previousPrivacyPath: "/privacy/2026-11-23",
} as const;

/**
 * 2026년 12월 24일 시행 약관·방침 개정의 날짜와 주소
 *
 * 새 판은 시행일 주소에 따로 두고, `/terms`·`/privacy`는 effectiveAt 전까지 지금 판을, 그 뒤에는 새 판을 보여 준다.
 * noticeDate는 공지 페이지를 실제로 게시한 날이어야 한다.
 * 이용자에게 불리한 변경이라 시행일보다 30일 이상 앞서야 한다.
 */
export const LEGAL_REVISION = {
  noticeDate: "2026년 11월 24일",
  effectiveDate: "2026년 12월 24일",
  // 판을 고르는 기준 시각이다. 시간대(+09:00)를 빼면 서버가 UTC로 읽어 9시간 늦게 바뀐다
  effectiveAt: "2026-12-24T00:00:00+09:00",
  previousEffectiveDate: "2026년 11월 23일",
  previousLastDate: "2026년 12월 23일",
  noticePath: "/notice/2026-12-24",
  termsPath: "/terms/2026-12-24",
  privacyPath: "/privacy/2026-12-24",
  previousTermsPath: "/terms/2026-11-23",
  previousPrivacyPath: "/privacy/2026-11-23",
} as const;

export const SITE = {
  appName: "포메",
  appNameKo: "Pome",
  teamName: "숨 벅찬 청년들",
  supportEmail: "breathless.youth@gmail.com",
  privacyPath: "/privacy",
  // Google Play 가 요구하는 앱 밖 계정 삭제 요청 페이지. Play Console 의 계정 삭제 URL 칸에 이 주소를 넣는다
  accountDeletionPath: "/account-deletion",
  // GA4 측정 ID. 페이지 소스에 그대로 실리는 공개 값이라 환경변수로 빼지 않는다
  gaMeasurementId: "G-RFCX9MHMYR",
  // Hotjar(Contentsquare) 태그 ID. 페이지 소스에 실리는 공개 값이다.
  // 빈 문자열이면 스크립트를 심지 않는다
  hotjarTagId: "886e521c1d612",
  siteUrl: PRODUCTION_URL,
  // iOS 정식 출시. iPhone CTA 가 전부 이 주소로 나간다.
  // App Store Connect 캠페인 링크(pt·ct)라 App Analytics 에서 랜딩 유입 설치를
  // 따로 볼 수 있다. 앱 이름이 바뀌어도 id 형식은 그대로 열리므로 슬러그 없이 둔다
  appStoreUrl:
    "https://apps.apple.com/app/apple-store/id6797220287?pt=129235193&ct=landing_page&mt=8",
  // Android 정식 출시. Android CTA 가 전부 이 주소로 나간다.
  // referrer 에 실은 UTM 은 Play Console 획득 보고서에서 랜딩 유입 설치를 따로
  // 보는 용도다 — appStoreUrl 의 ct=landing_page 와 짝을 맞췄다
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.breathlessyouth.mobile&referrer=utm_source%3Dlanding_page%26utm_medium%3Dreferral%26utm_campaign%3Dlanding_page",
} as const;
