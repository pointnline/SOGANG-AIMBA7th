// SOGANG AIMBA 7th — AI 이벤트 레이더 데이터 소스 (독립 파일)
//
// ⚠️ 이 파일은 /radar 커맨드(크론)가 통째로 재생성하는 "생성물"이다.
//    수기 편집보다, 다음 수집 사이클에서 자동 갱신되는 것을 기본으로 한다.
//    스키마(인터페이스)만 안정적으로 유지하고, RADAR_EVENTS 배열은 교체된다.
//
// 검증 상태(verified):
//   "verified"  = 링크 HTTP 200 + 날짜·장소·주최 교차확인 완료 (풀검증 통과)
//   "link-ok"   = 링크 도달 확인, 메타 교차검증 일부 미완
//   "seed"      = 베리해피독 수집분, 자동검증 전 (초기 시드)
//   "failed"    = 검증 실패 — 화면에 [미검증] 경고와 함께 노출
//
// 큐레이션(curate):  pick=추천 / watch=관심 / exclude=제외(저품질·홍보성)
// 조전무 시간대(jjFlag): weekday-work=평일 업무시간(⚠️) / weekday-eve=평일 저녁 / weekend=주말

export type RadarTier = 1 | 2 | 3 | 4;
export type RadarVerified = "verified" | "link-ok" | "seed" | "failed";
export type RadarCurate = "pick" | "watch" | "exclude";
export type RadarRegion = "서울" | "수도권" | "온라인";
export type RadarPriceType = "free" | "paid" | "approval" | "split" | "unknown";
export type RadarLinkType = "official" | "registration" | "partner" | "community";
export type RadarJjFlag = "weekday-work" | "weekday-eve" | "weekend" | "multi";

export interface RadarEvent {
  id: string;
  title: string;
  date: string; // ISO 시작일 YYYY-MM-DD
  dateEnd?: string; // 다일 행사 종료일
  dateLabel: string; // 화면 표기 "2026-06-06(토) 10:00"
  recurring?: string; // 반복 행사 표기 "매주 금 19:00"
  venue: string; // 장소
  region: RadarRegion;
  host: string; // 주최
  price: string; // 화면 표기 "무료" / "20,000원" / "유료(승인제)"
  priceType: RadarPriceType;
  link: string;
  linkType: RadarLinkType;
  point: string; // 한 줄 포인트
  tier: RadarTier; // 실무가치 1(최상)~4
  category: string; // 에이전트 / 빅테크 / 정책 / 전시 / 네트워킹 / 교육
  verified: RadarVerified;
  verifyNote?: string;
  jjFlag: RadarJjFlag; // 조전무 참석 시간대
  curate: RadarCurate;
  excludeReason?: string;
}

export interface RadarMeta {
  generated: string; // 생성일
  baseDate: string; // 기준일(향후 N일의 시작점)
  rangeDays: number; // 탐색 범위(일)
  source: string;
  total: number;
  pickCount: number;
  excludeCount: number;
}

// 실무가치 티어 정의 (정렬·뱃지에 사용)
export const RADAR_TIERS: Record<RadarTier, { label: string; desc: string; color: string }> = {
  1: { label: "T1 · 에이전트/개발", desc: "AI 에이전트·개발자동화 직접 관련", color: "#8B0029" },
  2: { label: "T2 · 빅테크/모델사", desc: "빅테크·모델사·클라우드 공식 행사", color: "#a07f47" },
  3: { label: "T3 · 투자/정책/산업", desc: "투자·정책·산업 인사이트 가치", color: "#3d342d" },
  4: { label: "T4 · 네트워킹", desc: "커뮤니티 네트워킹 가치", color: "#6b5e54" },
};

export const RADAR_EVENTS: RadarEvent[] = [
  // ───────────── TIER 1 · 에이전트/개발 ─────────────
  {
    id: "n8n-asia-tour-seoul-0118",
    title: "n8n Asia Tour: Meet the n8n Team & Seoul Community Event",
    date: "2027-01-18",
    dateLabel: "2027-01-18(월) 18:00–21:00",
    venue: "엘타워(El Tower), 서울 서초",
    region: "서울",
    host: "n8n 서울 앰배서더 · 데이터팝콘",
    price: "무료(대기 등록)",
    priceType: "free",
    link: "https://luma.com/n8n-8u7a",
    linkType: "registration",
    point: "n8n 본사 팀이 직접 와서 실제 사례를 즉석에서 만들어 보이는 자동화 밋업이다. 딜 업무 자동화에 n8n을 쓰는 만큼 질문거리를 가져갈 만하다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26) — 1/18 18:00–21:00, El Tower. 잔여석 0으로 대기 등록만 가능. 상세 아젠다 추후 공개",
    jjFlag: "weekday-eve",
    curate: "pick",
  },
  {
    id: "awskrug-agentic-engineering-0112",
    title: "AWSKRUG 플랫폼엔지니어링 모임 - 제조 Enterprise의 AX와 Agentic Engineering",
    date: "2027-01-12",
    dateLabel: "2027-01-12(화) 19:00–21:00",
    venue: "센터필드 EAST 18층(테헤란로 231), 서울 강남 역삼",
    region: "서울",
    host: "AWSKRUG",
    price: "10,000원(사전 입금)",
    priceType: "paid",
    link: "https://www.meetup.com/awskrug/events/317922387/",
    linkType: "community",
    point: "AWS 컨설턴트가 대기업 AX용 에이전트 플랫폼을 실제로 만든 과정을 공유한다. 금융사에 에이전트를 도입할 때의 설계 참고가 된다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "Meetup 본문 확인(2026-12-26). 본문에는 '1월 12일 목요일'로 적혀 있으나 2027-01-12는 화요일. 건물 출입용 사전 등록과 참가비 입금 필요",
    jjFlag: "weekday-eve",
    curate: "pick",
  },
  {
    id: "talk-together-fde-0108",
    title: "Talk Together with FDE",
    date: "2027-01-08",
    dateLabel: "2027-01-08(금) 19:00–22:00",
    venue: "위워크 선릉 3호점 2층(선릉로 428), 서울 강남",
    region: "서울",
    host: "진형민(개인 주최)",
    price: "무료(승인제)",
    priceType: "approval",
    link: "https://luma.com/4ecr2a8q",
    linkType: "registration",
    point: "고객 현장에서 AI를 업무에 안착시키는 FDE들의 소규모 토크다. 사내 AX를 추진할 때 겪는 문제를 직접 물어볼 수 있다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26) — 정원 20명·승인제, 잔여 3석",
    jjFlag: "weekday-eve",
    curate: "pick",
  },
  {
    id: "ai-builders-nye-1231",
    title: "New Year's Eve Special Night with AI Tinkerers / Builders",
    date: "2026-12-31",
    dateLabel: "2026-12-31(목) 18:30–22:00",
    venue: "이태원 파티룸 베버리(이태원로27가길 13), 서울 용산",
    region: "서울",
    host: "AI Builders Seoul",
    price: "무료(승인제)",
    priceType: "approval",
    link: "https://luma.com/5as70jtj",
    linkType: "registration",
    point: "에이전트의 메모리·평가·비용·안정성을 놓고 빌더들이 비교하고 데모를 보인다. 다만 송년 파티 성격이 섞여 있다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26). Meetup 중복 게시는 시간이 19:00–23:00로 달라 참석 전 확인 필요",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  // ───────────── TIER 3 · 투자/정책/산업 ─────────────
  {
    id: "mk-ces2027-debriefing-0113",
    title: "매일경제 CES 2027 디브리핑 현장 & 라이브 세미나",
    date: "2027-01-13",
    dateLabel: "2027-01-13(수) 10:00–13:00",
    venue: "슈피겐홀(봉은사로 446), 서울 강남 · 온라인 병행",
    region: "서울",
    host: "매일경제",
    price: "유료(40,000원~275,000원)",
    priceType: "paid",
    link: "https://event-us.kr/ces/event/141500",
    linkType: "registration",
    point: "CES 2027 직후 AI·산업 흐름을 반나절에 정리한다. 투자 검토 업종의 방향을 훑기에 좋다.",
    tier: 3,
    category: "산업",
    verified: "verified",
    verifyNote: "이벤터스 페이지의 일시·장소·가격 확인(2026-12-26). 신청 마감 1/12",
    jjFlag: "weekday-work",
    curate: "pick",
  },
  {
    id: "kotra-ces-ai-forum-0120",
    title: "CES 2027 연계 AI 혁신포럼",
    date: "2027-01-20",
    dateLabel: "2027-01-20(수) 10:00–17:00",
    venue: "코엑스 아셈볼룸, 서울 강남 삼성",
    region: "서울",
    host: "KOTRA",
    price: "미확인",
    priceType: "unknown",
    link: "https://kotra.or.kr/upload/2026/11/06/BM202611060000114391_0.pdf",
    linkType: "official",
    point: "CES 결과 세미나와 AI 기업 피칭, 글로벌 VC 투자 동향이 한자리에 있다. 인수금융·PE 관점의 AI 기업 발굴 기회다.",
    tier: 3,
    category: "산업",
    verified: "link-ok",
    verifyNote: "KOTRA 쇼케이스 모집 공고(PDF)에서 일시·장소 확인. 일반 참관 신청 방법과 참가비는 확인하지 못함. 일정 변동 가능",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  {
    id: "douzone-ai-conference-0121",
    title: "DOUZONE AI Conference 2027",
    date: "2027-01-21",
    dateLabel: "2027-01-21(목) 종일",
    venue: "코엑스 그랜드볼룸, 서울 강남 삼성",
    region: "서울",
    host: "더존비즈온",
    price: "무료(사전등록·확정 안내)",
    priceType: "approval",
    link: "https://www.techsuda.com/douzone-bizon-ai-conference-2027-one-ai-desktop-coex/",
    linkType: "partner",
    point: "ERP 회사가 업무용 AI 에이전트를 시연하고 고객사 도입 사례를 패널로 다룬다. 기업의 AI 도입 실태를 보는 자리다.",
    tier: 3,
    category: "산업",
    verified: "link-ok",
    verifyNote: "보도 기사(2026-12-23)로 일시·장소·무료 확인. 사전등록 페이지는 자동 접속이 차단돼 확인하지 못함. 시작 시각 미확인",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  // ───────────── TIER 4 · 커뮤니티 네트워킹 ─────────────
  {
    id: "prompt-and-pint-0107",
    title: "Prompt & Pint #001 — 바이브 코딩 & 맥주",
    date: "2027-01-07",
    dateLabel: "2027-01-07(목) 18:30–21:30",
    venue: "Goose Island Brewhouse(역삼로 118), 서울 강남",
    region: "서울",
    host: "QC(개인 주최)",
    price: "무료(대기 등록)",
    priceType: "free",
    link: "https://luma.com/akisip3x",
    linkType: "registration",
    point: "노트북을 들고 AI 도구로 함께 만들어 보는 가벼운 저녁 모임이다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26). 잔여석 0으로 대기 등록",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "ai-startup-retrospective-1229",
    title: "AI 스타트업, 혼자 하지 마세요 — 한 해 회고 & 네트워킹",
    date: "2026-12-29",
    dateLabel: "2026-12-29(화) 19:00–21:00",
    venue: "서울 용산구 새창로 147",
    region: "서울",
    host: "Alvin A(개인 주최)",
    price: "무료(승인제)",
    priceType: "approval",
    link: "https://luma.com/zgqriwk5",
    linkType: "registration",
    point: "AI로 무언가를 만드는 사람들의 소규모 연말 회고 모임이다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26). 잔여 12석",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "ai-adoption-talk-0109",
    title: "AI Adoption Talk - Learning & Talking on AI",
    date: "2027-01-09",
    dateLabel: "2027-01-09(토) 12:00–13:00",
    recurring: "1/9·1/23(토) 12:00",
    venue: "강남역 인근(강남대로 410), 서울",
    region: "서울",
    host: "AI Seoul",
    price: "미확인",
    priceType: "unknown",
    link: "https://www.meetup.com/ai-seoul-public/events/317770583/",
    linkType: "community",
    point: "AI 도입을 주제로 토론하는 점심 시간 소모임이다.",
    tier: 4,
    category: "네트워킹",
    verified: "link-ok",
    verifyNote: "Meetup 일시·장소 확인. 주제는 댓글로 추후 공지, 참가비 미확인. 1/23(토)에도 열림",
    jjFlag: "weekend",
    curate: "watch",
  },
  {
    id: "aidenteti-beyond-the-hack-0116",
    title: "BEYOND THE HACK: 빌딩 리캡 with CertiK",
    date: "2027-01-16",
    dateLabel: "2027-01-16(토) 14:00–17:00",
    venue: "서울용산시제품제작소(청파로 77), 서울 용산",
    region: "서울",
    host: "AidentetiCrew",
    price: "무료(승인제)",
    priceType: "approval",
    link: "https://luma.com/zmjxnlm9",
    linkType: "registration",
    point: "해커톤에서 만든 제품의 회고와 보안감사 강연을 함께 듣는다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26)",
    jjFlag: "weekend",
    curate: "watch",
  },
  // ───────────── 제외 (캘린더 비노출) ─────────────
  {
    id: "hacky-talky-script-fight-0108",
    title: "HACKY-TALKY: SCRIPT FIGHT",
    date: "2027-01-08",
    dateLabel: "2027-01-08(금) 19:00 – 01-09(토) 07:00",
    venue: "역삼 GS타워, 서울 강남",
    region: "서울",
    host: "Channel Dev Meetup at University",
    price: "무료",
    priceType: "free",
    link: "https://luma.com/gbjpl58r",
    linkType: "registration",
    point: "코드로 겨루는 밤샘 해커톤이다.",
    tier: 4,
    category: "빌드",
    verified: "verified",
    verifyNote: "Luma 확인(2026-12-26) — 마감",
    jjFlag: "multi",
    curate: "exclude",
    excludeReason: "대학생 대상 해커톤이고 신청이 마감됐다",
  },
  {
    id: "gempai-meetup-49-1229",
    title: "젬파이밋업 49회차 x H.I.P",
    date: "2026-12-29",
    dateLabel: "2026-12-29(화) 18:30–22:30",
    venue: "미진플로어(동교로 134 지하 1층), 서울 마포",
    region: "서울",
    host: "GAME AiCON",
    price: "무료(승인제)",
    priceType: "approval",
    link: "https://luma.com/a2pdmh20",
    linkType: "registration",
    point: "게임 개발자 커뮤니티 송년 밋업이다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26)",
    jjFlag: "weekday-eve",
    curate: "exclude",
    excludeReason: "게임 개발 중심이라 실무 관련성이 낮다",
  },
  {
    id: "konkuk-notion-ai-1229",
    title: "Notion AI 실습 워크샵",
    date: "2026-12-29",
    dateLabel: "2026-12-29(화) 14:00–18:00",
    venue: "건국대 상허기념도서관, 서울 광진",
    region: "서울",
    host: "최은서(개인 주최)",
    price: "무료",
    priceType: "free",
    link: "https://luma.com/2lfdjxrq",
    linkType: "registration",
    point: "Notion AI 기초 실습이다.",
    tier: 4,
    category: "교육",
    verified: "verified",
    verifyNote: "Luma 본문 확인(2026-12-26)",
    jjFlag: "weekday-work",
    curate: "exclude",
    excludeReason: "건국대 학생 대상이다",
  },
];

const pickCount = RADAR_EVENTS.filter((e) => e.curate === "pick").length;
const excludeCount = RADAR_EVENTS.filter((e) => e.curate === "exclude").length;

export const RADAR_META: RadarMeta = {
  generated: "2026-12-26",
  baseDate: "2026-12-28",
  rangeDays: 30,
  source:
    "2026-12-26 /radar --no-build --since 2026-12-28 --range 30 재생성 (윈도우 2026-12-28~2027-01-27) — Luma 서울 디스커버·Meetup·이벤터스·Dev-Event 목록·온오프믹스·웹 검색과 주최 공지를 2026-12-26에 확인. 직전 호 항목은 모두 지난 행사라 뺐다. 빅테크·모델사 공식 행사는 이 기간에 확인하지 못했다.",
  total: RADAR_EVENTS.length,
  pickCount,
  excludeCount,
};

// 화면 정렬용 헬퍼: 큐레이션(pick>watch>exclude) → 티어 → 날짜
const CURATE_ORDER: Record<RadarCurate, number> = { pick: 0, watch: 1, exclude: 2 };

export function sortedRadarEvents(): RadarEvent[] {
  return [...RADAR_EVENTS].sort((a, b) => {
    if (CURATE_ORDER[a.curate] !== CURATE_ORDER[b.curate]) {
      return CURATE_ORDER[a.curate] - CURATE_ORDER[b.curate];
    }
    if (a.tier !== b.tier) return a.tier - b.tier;
    return a.date.localeCompare(b.date);
  });
}

export const RADAR_PICKS = sortedRadarEvents().filter((e) => e.curate === "pick");
export const RADAR_WATCH = sortedRadarEvents().filter((e) => e.curate === "watch");
export const RADAR_EXCLUDED = sortedRadarEvents().filter((e) => e.curate === "exclude");

// ───────────── 캘린더 어댑터 ─────────────
// 홈 "AI 행사·모임 캘린더"가 레이더를 단일 소스로 읽도록 정규화한다.
// exclude(저품질)는 캘린더에서 빼고, 날짜순으로 정렬한다.

const DOW = ["일", "월", "화", "수", "목", "금", "토"];

function isoToShort(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}.${String(d).padStart(2, "0")}`;
}

function isoToDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  // 빌드 타임 결정적 계산(UTC 고정) — TZ 흔들림 방지
  return DOW[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

export interface CalendarRow {
  shortDate: string; // "6.06"
  day: string; // "토"
  rangeNote?: string; // "~6.12" / "매주"
  sortKey: string; // ISO
  title: string;
  where: string;
  link?: string;
  tag: string; // category
  tier: RadarTier;
  price: string;
  priceType: RadarPriceType;
  verified: RadarVerified;
  jjWork: boolean; // 평일 업무시간(⚠️)
}

export const CALENDAR_ROWS: CalendarRow[] = sortedRadarEvents()
  .filter((e) => e.curate !== "exclude")
  .map((e) => ({
    shortDate: isoToShort(e.date),
    day: e.recurring ? "금" : isoToDay(e.date),
    rangeNote: e.recurring ? "매주" : e.dateEnd ? `~${isoToShort(e.dateEnd)}` : undefined,
    sortKey: e.date,
    title: e.title,
    where: e.venue,
    link: e.link,
    tag: e.category,
    tier: e.tier,
    price: e.price,
    priceType: e.priceType,
    verified: e.verified,
    jjWork: e.jjFlag === "weekday-work",
  }))
  .sort((a, b) => a.sortKey.localeCompare(b.sortKey));
