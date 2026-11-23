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
    id: "compiled-17-seoul-1109",
    title: "c0mpiled-17: Seoul — YC 'Request for Startups' 빌드 해커톤",
    date: "2026-11-09",
    dateLabel: "2026-11-09(월) 09:00–19:00",
    venue: "코엑스 스타트업 브랜치 2층 A01(영동대로 513), 서울 강남",
    region: "서울",
    host: "Transpose Platform · 아산나눔재단 · 한국벤처캐피탈협회(KVCA) · 한국벤처투자(KVIC) · 한국무역협회(KITA)",
    price: "무료(승인제, 약 150명 선발 · 신청 10/30 23:59 마감)",
    priceType: "approval",
    link: "https://luma.com/compiled-8lsr",
    linkType: "registration",
    point: "Y Combinator의 'Request for Startups' 주제 중 하나를 골라 현장에서 만들고 90초 데모로 심사받는 하루짜리 해커톤. 벤처캐피탈협회·한국벤처투자가 함께해 VC 시각에서 AI 창업 아이디어가 어떻게 평가되는지 볼 수 있다. 영어 진행, 평일 종일. 신청은 이미 마감돼 당일(오늘) 행사다.",
    tier: 1,
    category: "빌드",
    verified: "verified",
    verifyNote: "Luma 페이지 재확인(HTTP 200, 2026-11-09 재검증) — start_at(UTC 00:00=KST 09:00)·장소(COEX Startup Branch 2F A01) 불변. 신청 마감(10/30)은 직전 호 확인분 유지",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  {
    id: "furiosa-dev-meetup-1112",
    title: "Furiosa Developer Meetup (퓨리오사AI)",
    date: "2026-11-12",
    dateLabel: "2026-11-12(목) 15:30–19:00",
    venue: "서울 강남구 도산대로 145 7층",
    region: "서울",
    host: "퓨리오사AI(FuriosaAI)",
    price: "무료(승인제)",
    priceType: "approval",
    link: "https://luma.com/1kshcws3",
    linkType: "registration",
    point: "퓨리오사 소프트웨어 스택을 직접 만드는 엔지니어들이 스택 전체 구성, Furiosa-LLM의 프로덕션 배포·운영, 성능 최적화 경험을 공유한다. 국산 AI 반도체 위에서 LLM 서빙이 어떻게 돌아가는지 1차 소스로 듣는 자리. 평일 오후라 반차가 필요하다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-09) — start_at 06:30Z=KST 15:30·end 10:00Z=19:00·장소(도산대로 145 7층)·is_free·승인제 확인. 직전 정리 자료(dev-event)의 16:00 시작 표기와 달라 Luma 원문 기준으로 적음",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  {
    id: "pytorch-day-korea-1121",
    title: "PyTorch Day Korea 2026 — Torch YAHO!",
    date: "2026-11-21",
    dateLabel: "2026-11-21(토) 09:00–18:00",
    venue: "센터필드 EAST 18층 AWS(테헤란로 231), 서울 강남 역삼",
    region: "서울",
    host: "파이토치 한국 사용자 모임(PyTorchKR)",
    price: "30,000원(신청 10/16~11/16 23:30)",
    priceType: "paid",
    link: "https://event-us.kr/pytorchkr/event/136733",
    linkType: "registration",
    point: "파이토치 한국 사용자 모임이 처음 여는 대규모 오프라인 컨퍼런스로 Build·Serve·Run 세 트랙을 하루에 훑는다. 모델을 만들고 서비스에 올리는 현업 개발자 밀도가 높아 사내 AI 도구를 직접 굴릴 때 쓸 최신 스택 감을 잡기 좋다. 토요일이라 업무 충돌이 없다. 신청 마감 11/16이 가깝다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/21 09:00–18:00)·장소(센터필드 EAST 18층)·가격 30,000원·신청기간·주최 교차확인. 공식 사이트(pytorchday.kr, HTTP 200)에 날짜·3트랙 표기, 세션 상세는 미공개 문구 상태",
    jjFlag: "weekend",
    curate: "pick",
  },
  {
    id: "dinotitia-nipa-hackathon-1121",
    title: "[2회차] 디노티시아 NIPA 오픈소스 해커톤",
    date: "2026-11-21",
    dateLabel: "2026-11-21(토) 13:00–18:00",
    venue: "모두의연구소 강남캠퍼스(강남대로 324 디오슈페리움 2층), 서울 강남 역삼",
    region: "서울",
    host: "디노티시아 커뮤니티 (Luma 호스트 표기)",
    price: "무료",
    priceType: "free",
    link: "https://luma.com/z8hzosog",
    linkType: "registration",
    point: "디노티시아의 DNA 모델 소개, DNA Factory 등 학습·평가 도구 탐색, 오픈소스 PR 기여 실습으로 이어지는 토요일 오후 해커톤. 국산 오픈소스 모델을 직접 만져 보고 기여하는 경험을 하기 좋다.",
    tier: 1,
    category: "빌드",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-09) — start_at 04:00Z=KST 13:00·end 09:00Z=18:00·장소(모두의연구소 강남캠퍼스)·is_free·승인 불필요 확인. 세부 상금·정원은 미확인",
    jjFlag: "weekend",
    curate: "watch",
  },
  {
    id: "aws-community-day-seoul-1122",
    title: "AWS Community Day Seoul 2026 — AI 에이전트 시대의 클라우드 운영 배우기",
    date: "2026-11-22",
    dateLabel: "2026-11-22(일) 13:00–18:00",
    venue: "스페이스쉐어 삼성역센터, 서울 강남",
    region: "서울",
    host: "AWS한국사용자모임(AWSKRUG)",
    price: "유료(금액은 페이지 미표기)",
    priceType: "paid",
    link: "https://cday2026.awskr.org/",
    linkType: "official",
    point: "AWS 한국 사용자 모임이 여는 커뮤니티 데이로 올해 주제가 'AI 에이전트 시대의 클라우드 운영'이다. 일요일 오후라 시간이 맞고, 에이전트를 실제 인프라에서 굴릴 때의 운영 노하우를 청취하는 용도다.",
    tier: 1,
    category: "개발",
    verified: "link-ok",
    verifyNote: "공식 사이트 HTTP 200(2026-11-09) — 페이지 메타에 '11월 22일(일) 13:00 ~ 18:00, 스페이스쉐어 삼성역센터' 표기, 유료는 dev-event 분류 기준. 참가비·세션표는 페이지에서 확인되지 않아 link-ok",
    jjFlag: "weekend",
    curate: "watch",
  },
  {
    id: "ai-tinkerers-seoul-demo-night-1124",
    title: "AI Tinkerers Seoul : November Demo Night",
    date: "2026-11-24",
    dateLabel: "2026-11-24(화) 18:30–21:00",
    venue: "서울 역삼(비공개 장소, 승인 후 안내)",
    region: "서울",
    host: "AI Tinkerers - Seoul",
    price: "무료(RSVP 승인제)",
    priceType: "approval",
    link: "https://seoul.aitinkerers.org/p/ai-tinkerers-seoul-november-demo-night",
    linkType: "official",
    point: "라이트닝 토크와 라이브 AI 데모, 빌더 네트워킹으로 채운 기술 데모 나이트. 발표는 실제 코드나 프로덕션 워크스루가 조건이라 서울 빌더들이 지금 무엇을 만드는지 가장 실물에 가깝게 볼 수 있다. 이메일과 GitHub/LinkedIn/X로 RSVP한다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "챕터 공식 페이지 직접 확인(HTTP 200, 2026-11-09) — JSON-LD 일시(11/24 18:30–21:00 KST)·지역(역삼)·주최·무료 확인. 상세 장소는 'Private venue'로 비공개",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "vllm-korea-meetup-3-1126",
    title: "3rd vLLM Korea Meetup",
    date: "2026-11-26",
    dateLabel: "2026-11-26(목) 18:00–22:00",
    venue: "드림플러스 강남 지하 1층 메인 이벤트홀(강남대로 311), 서울 서초",
    region: "서울",
    host: "vLLM Korea 커뮤니티 · 리벨리온 · 스퀴즈비츠",
    price: "무료(대기 신청만 가능, 마감 임박 표기)",
    priceType: "free",
    link: "https://event-us.kr/vllmkr/event/137780",
    linkType: "registration",
    point: "LLM 추론 엔진 vLLM의 한국 커뮤니티 세 번째 밋업. 사내에서 모델을 직접 서빙하는 날이 오면 필요한 추론 최적화 감각을 현업 엔지니어에게 듣는 자리다. 신청이 거의 찼다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/26 18:00–22:00)·장소(드림플러스 강남 B1)·무료 확인, 페이지에 'for Waitlist 마감임박' 표기. 세션 상세 미확인",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "commitco-copilot-legacy-1127",
    title: "GitHub Copilot 활용한 레거시 애플리케이션 현대화 핸즈온 워크샵 (COMMIT/CO)",
    date: "2026-11-27",
    dateLabel: "2026-11-27(금) 18:00–21:00",
    venue: "한국마이크로소프트(종로1길 50), 서울 종로",
    region: "서울",
    host: "COMMIT/CO(커밋코 커뮤니티)",
    price: "무료(신청 ~11/27 18:00)",
    priceType: "free",
    link: "https://ticketa.co/event/3wv8qz2b",
    linkType: "registration",
    point: "오래된 코드를 GitHub Copilot으로 현대화하는 과정을 노트북으로 직접 따라 하는 금요일 저녁 핸즈온. 사내 레거시 엑셀·스크립트를 AI로 옮겨 보는 작업의 연습장으로 쓸 만하다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "티켓타코 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/27 18:00–21:00)·장소(한국마이크로소프트)·주최(COMMIT/CO)·무료 교차확인. 세부 커리큘럼은 미확인",
    jjFlag: "weekday-eve",
    curate: "watch",
  },

  // ───────────── TIER 2 · 빅테크/모델사 ─────────────
  {
    id: "nvidia-ai-day-seoul-1109",
    title: "NVIDIA AI Day Seoul 2026 — 세션 + 핸즈온 워크숍",
    date: "2026-11-09",
    dateEnd: "2026-11-10",
    dateLabel: "2026-11-09(월)~11-10(화)",
    venue: "코엑스(세부 홀 페이지 미표기), 서울 강남",
    region: "서울",
    host: "NVIDIA",
    price: "11/10 원데이 워크숍 USD 199(얼리버드 ~10/19)·정가 USD 500 · AI Day 패스 가격은 페이지 미표기",
    priceType: "paid",
    link: "https://www.nvidia.com/ko-kr/ai-days/",
    linkType: "official",
    point: "NVIDIA가 코엑스에서 여는 이틀짜리 행사. 11/9 오전 10시 Deepu Talla(로보틱스·엣지 AI 부사장)의 피지컬 AI·Isaac·AI 팩토리 세션을 시작으로 에이전틱 AI·피지컬 AI·AI 인프라 트랙이 열리고, 11/10에는 NVIDIA 전문가의 유료 원데이 핸즈온 워크숍이 이어진다. 패스 소지자는 어소시에이트 인증 시험 1회 무료 응시. 피지컬 AI 섹터를 공급사 1차 소스로 듣는 자리. 오늘 개막한다.",
    tier: 2,
    category: "빅테크",
    verified: "verified",
    verifyNote: "NVIDIA 공식 페이지 재확인(HTTP 200, 2026-11-09) — '11월 9~10일, 2026 | 코엑스' 불변. 워크숍 참가비·인증 시험·11/9 10:00 세션은 직전 호(2026-10-10) 교차확인분 유지. AI Day 패스 가격과 세부 홀은 페이지 미표기",
    jjFlag: "multi",
    curate: "pick",
  },
  {
    id: "intel-ai-summit-seoul-1112",
    title: "Intel AI Summit Seoul 2026",
    date: "2026-11-12",
    dateLabel: "2026-11-12(목) 09:00–17:00",
    venue: "코엑스(영동대로 513), 서울 강남",
    region: "서울",
    host: "인텔코리아",
    price: "무료(신청 마감 11/6 09:00)",
    priceType: "free",
    link: "https://event-us.kr/intelseminar/event/131490",
    linkType: "registration",
    point: "기업 AI 인프라부터 AI PC, 엣지 AI, AI 솔루션까지 인텔과 파트너사가 방향을 제시하는 하루 서밋. 신청이 이미 닫혀 현장 등록 여부는 공지로 확인해야 한다. 평일 종일이라 참석 부담이 크다.",
    tier: 2,
    category: "빅테크",
    verified: "link-ok",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/12 09:00–17:00)·장소(코엑스)·주최·무료 확인. 신청 기간 종료(dev-event 표기 ~11/6 09:00), 세션표는 미확인이라 link-ok",
    jjFlag: "weekday-work",
    curate: "watch",
  },

  // ───────────── TIER 3 · 투자/정책/산업 ─────────────
  {
    id: "openkcloud-devday-1110",
    title: "openKcloud DevDay 2026 — 모두를 위한 AI, 관측에서 서비스까지 AI로 연결되는 클라우드",
    date: "2026-11-10",
    dateLabel: "2026-11-10(화) 13:30–18:00",
    venue: "ST Center(과학기술회관) 중회의실3(테헤란로7길 22), 서울 강남 역삼",
    region: "서울",
    host: "OpenKcloud 커뮤니티",
    price: "무료(대기 신청만 가능, 마감 임박 표기)",
    priceType: "free",
    link: "https://event-us.kr/openkcloud/event/137324",
    linkType: "registration",
    point: "AI 반도체와 클라우드를 묶어 AI 데이터센터 시대의 관측·스케줄링·통합관리 기술을 짚는 오픈소스 클라우드 커뮤니티 행사. 산업 인프라 쪽 흐름을 보는 용도이고 평일 오후, 내일 열린다.",
    tier: 3,
    category: "산업",
    verified: "verified",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/10 13:30–18:00)·장소(ST Center 중회의실3)·주최·무료 확인, 페이지에 'for Waitlist 마감임박' 표기. 세션표 미확인",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  {
    id: "venture-park-ai-business-1112",
    title: "[Venture Park] AI와 비즈니스의 미래 (AI & the Future of Business)",
    date: "2026-11-12",
    dateLabel: "2026-11-12(목) 17:00–20:00",
    venue: "SVC 서울(양화로 136), 서울 마포",
    region: "서울",
    host: "SVC Seoul (Luma 호스트 Global Team)",
    price: "무료(승인 불필요)",
    priceType: "free",
    link: "https://luma.com/mfv9gffr",
    linkType: "registration",
    point: "AI가 정보를 찾고 의사결정을 돕고 업무를 실행하는 단계로 가면서 비즈니스 기회가 어디로 옮겨 가는지 다루는 스타트업·창업 커뮤니티 행사. 평일 늦은 오후로 퇴근 후 합류가 가능하다. 세부 연사 구성은 페이지에서 확인하지 못했다.",
    tier: 3,
    category: "산업",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-09) — start_at 08:00Z=KST 17:00·end 11:00Z=20:00·장소(양화로 136)·호스트·is_free·승인 불필요 확인. 연사·세션표 미확인",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "naek-ai-native-forum-1114",
    title: "제23회 차세대 테크 리더십포럼 — AI-Native System: 지능화로 다시 설계되는 공학",
    date: "2026-11-14",
    dateLabel: "2026-11-14(토) 14:00–18:00",
    venue: "숙명여자대학교 제2창학캠퍼스 눈꽃광장홀(청파로47길 99), 서울 용산",
    region: "서울",
    host: "한국공학한림원(NAEK) · 차세대공학리더(YEHS)",
    price: "무료(신청 ~11/12 23:59)",
    priceType: "free",
    link: "https://event-us.kr/naekyehs/event/137280",
    linkType: "registration",
    point: "공학 시스템 전체를 AI 중심으로 다시 설계하는 흐름을 학계·산업계 시각에서 보는 토요일 오후 포럼. 학술·정책 관점의 인사이트를 얻는 용도다. 신청 마감이 11/12로 가깝다.",
    tier: 3,
    category: "학술",
    verified: "verified",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/14 14:00–18:00)·장소(숙명여대 제2창학캠퍼스 눈꽃광장홀)·주최·무료·신청기간 교차확인. 연사·세션표 미확인",
    jjFlag: "weekend",
    curate: "watch",
  },

  // ───────────── TIER 4 · 네트워킹 ─────────────
  {
    id: "imweb-techground-26-1118",
    title: "아임웹 테크그라운드 26 — 선 넘는 개발자들의 이야기",
    date: "2026-11-18",
    dateLabel: "2026-11-18(수) 19:00–22:00",
    venue: "브이플렉스(테헤란로 501), 서울 강남",
    region: "서울",
    host: "아임웹 테크",
    price: "무료",
    priceType: "free",
    link: "https://ticketa.co/event/qexwz60x",
    linkType: "registration",
    point: "'AI를 쓰면서 일이 정말 나아졌나, 그런 기분일 뿐인가'라는 질문을 엔지니어들이 직접 검증한 이야기를 푸는 평일 저녁 개발자 행사. 도입 효과를 숫자로 확인하는 관점이 사내 AI 도구 평가에 참고가 된다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "티켓타코 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/18 19:00–22:00)·장소(브이플렉스)·주최·무료 교차확인. 세션 상세 미확인",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "awskrug-connect-k8s-ai-1126",
    title: "AWSKRUG 커넥트 — 유럽 소버린 AI 및 AI 에이전트 기반 K8s 플랫폼 엔지니어링",
    date: "2026-11-26",
    dateLabel: "2026-11-26(목) 19:00–21:10",
    venue: "스파크플러스 강남4호점 IR룸 11B(서초대로77길 17), 서울 서초",
    region: "서울",
    host: "AWS 한국 사용자 모임(AWSKRUG) 커넥트 소모임 (Meetup)",
    price: "7,000원(식사·간식 제공 참가비)",
    priceType: "paid",
    link: "https://www.meetup.com/awskrug/events/317199460/",
    linkType: "community",
    point: "유럽 소버린 AI 사례와 AI 에이전트로 쿠버네티스 플랫폼을 운영하는 방식을 다루는 평일 저녁 소모임. 인프라 엔지니어 중심이라 딜 업무와 거리는 있으나 AI 에이전트 운영 흐름을 가볍게 접하는 용도다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Meetup 페이지 직접 확인(HTTP 200, 2026-11-09) — JSON-LD 일시(11/26 19:00–21:10)·장소(스파크플러스 강남4호점)·주최, 본문 참가비 7,000원 교차확인",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "devfest-afk-sogang-1205",
    title: "2026 Devfest: AFK - Away From Keyboard (GDG Campus Korea)",
    date: "2026-12-05",
    dateLabel: "2026-12-05(토) 12:30–19:00",
    venue: "서강대학교 정하상관 J관(백범로 35), 서울 마포",
    region: "서울",
    host: "GDG Campus Korea",
    price: "20,000원(얼리버드) · 25,000원(일반), 신청 ~11/27 18:00",
    priceType: "paid",
    link: "https://event-us.kr/gdgcampuskorea/event/138371",
    linkType: "registration",
    point: "구글 개발자 커뮤니티 GDG의 대학생·주니어 개발자 DevFest로 해커톤 요소가 섞여 있다. 행사장이 서강대 캠퍼스라 AIMBA 동선과 겹치지만 소개란이 비어 있어 AI 프로그램 비중은 확인하지 못했다.",
    tier: 4,
    category: "네트워킹",
    verified: "link-ok",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(12/5 12:30–19:00)·장소(서강대 정하상관)·주최·가격(2만/2.5만원)·신청기간 확인. 행사 소개란이 비어 프로그램·AI 비중 미확인이라 link-ok",
    jjFlag: "weekend",
    curate: "watch",
  },

  // ───────────── 제외 (캘린더 비노출) ─────────────
  {
    id: "khp-ai-talking-stage-1111",
    title: "K-하이테크 플랫폼 AI 세미나 (AI TALKING STAGE)",
    date: "2026-11-11",
    dateLabel: "2026-11-11(수) 14:00–17:00",
    venue: "SK T-타워 4층 수펙스홀(을지로 65), 서울 중구",
    region: "서울",
    host: "K-하이테크 플랫폼 · SK텔레콤",
    price: "무료(신청 11/8 23:00 마감)",
    priceType: "free",
    link: "https://event-us.kr/khpseminar/event/137948",
    linkType: "registration",
    point: "AI가 바꾸는 일과 커리어를 다루는 오프라인·온라인 병행 세미나.",
    tier: 3,
    category: "산업",
    verified: "verified",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/11 14:00–17:00)·장소(SK T-타워 수펙스홀)·주최·무료, 페이지에 '모집종료' 표기",
    jjFlag: "weekday-work",
    curate: "exclude",
    excludeReason: "신청이 11/8에 종료됐고 세션 정보가 부족하다. 캘린더 비노출",
  },
  {
    id: "trillion-agent-hackathon-1119",
    title: "TRILLION AGENT AI HACKATHON 2026 (트릴리온랩스)",
    date: "2026-11-19",
    dateEnd: "2026-11-20",
    dateLabel: "2026-11-19(목) 13:00 ~ 11-20(금) 12:00",
    venue: "드림플러스 강남 B1F 메인홀, 서울 서초",
    region: "서울",
    host: "트릴리온랩스(Trillion Labs)",
    price: "무료(총 10팀 선발, 모집 11/6 18:00 마감)",
    priceType: "approval",
    link: "https://hackathon.trillionlabs.co/",
    linkType: "official",
    point: "트릴리온랩스 오픈 소스 모델로 에이전트를 만드는 1박 2일 해커톤.",
    tier: 1,
    category: "빌드",
    verified: "verified",
    verifyNote: "공식 페이지 직접 확인(HTTP 200, 2026-11-09) — 일정(11/19 13:00~11/20 12:00)·장소(드림플러스 강남 B1F)·총 10팀 선발·모집 마감 11/6 18:00·상금 200만원 확인",
    jjFlag: "multi",
    curate: "exclude",
    excludeReason: "지원 접수가 11/6에 끝났고 선발 10팀 한정이라 참석 경로가 없다. 캘린더 비노출",
  },
  {
    id: "enerzai-ai-on-edge-1121",
    title: "[에너자이 기술 세미나] AI on Edge #2",
    date: "2026-11-21",
    dateLabel: "2026-11-21(토) 13:00–17:30",
    venue: "성홍타워 3층 Forest Hall(테헤란로 138), 서울 강남",
    region: "서울",
    host: "에너자이(ENERZAi)",
    price: "무료(대기 신청 표기)",
    priceType: "free",
    link: "https://event-us.kr/enerzai/event/138890",
    linkType: "registration",
    point: "엣지 AI 스타트업 에너자이의 자사 기술 세미나.",
    tier: 3,
    category: "산업",
    verified: "verified",
    verifyNote: "이벤터스 JSON-LD 직접 확인(HTTP 200, 2026-11-09) — 일시(11/21 13:00–17:30)·장소(성홍타워 3층)·주최·무료 확인",
    jjFlag: "weekend",
    curate: "exclude",
    excludeReason: "개별 기업의 자사 기술 소개 세미나로 업무 연결성이 낮다. 캘린더 비노출",
  },
  {
    id: "clickhouse-oliveyoung-meetup-1125",
    title: "ClickHouse x OliveYoung x NxtCloud 서울 밋업",
    date: "2026-11-25",
    dateLabel: "2026-11-25(수) 18:30–21:30",
    venue: "드림플러스 강남(강남대로 311), 서울 서초",
    region: "서울",
    host: "ClickHouse · 올리브영 · 넥스트클라우드",
    price: "무료(승인제)",
    priceType: "approval",
    link: "https://luma.com/clickh-gb3i",
    linkType: "registration",
    point: "ClickHouse 데이터베이스의 국내 운영 사례를 나누는 벤더 밋업.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-09) — start_at 09:30Z=KST 18:30·end 12:30Z=21:30·장소(드림플러스 강남)·호스트·승인제 확인",
    jjFlag: "weekday-eve",
    curate: "exclude",
    excludeReason: "데이터베이스 벤더 제품 밋업으로 AI는 사례 일부에 그친다. 캘린더 비노출",
  },
  {
    id: "fde-field-forum-1128",
    title: "2026 FDE Field Forum: FDE가 전달하는 현장의 이야기 (패스트캠퍼스)",
    date: "2026-11-28",
    dateLabel: "2026-11-28(토)",
    venue: "본아카데미홀(영등포구청역·양평역 인근), 서울 영등포",
    region: "서울",
    host: "패스트캠퍼스",
    price: "유료(금액 미확인, 구매 ~11/27 17:59)",
    priceType: "paid",
    link: "https://fastcampus.co.kr/data_thecamp_fdeforum",
    linkType: "official",
    point: "AI 전환 현장에서 FDE(고객 현장 파견 엔지니어)가 하는 일을 6인이 이야기하는 유료 포럼.",
    tier: 3,
    category: "교육",
    verified: "link-ok",
    verifyNote: "공식 페이지 HTTP 200(2026-11-09) — 일자(11/28 토)·장소(본아카데미홀, 225명 수용)·구매 마감(11/27 17:59) 표기 확인. 시각·정확한 주소·가격은 확인하지 못함",
    jjFlag: "weekend",
    curate: "exclude",
    excludeReason: "교육 업체가 파는 유료 티켓 포럼으로 홍보 성격이 강하고 시각·가격 정보가 부족하다. 캘린더 비노출",
  },
  {
    id: "nucoders-demoday-1204",
    title: "Nucoders 2nd Demoday: 누코더스 데모데이",
    date: "2026-12-04",
    dateLabel: "2026-12-04(금) 19:00–21:00",
    venue: "MARU 180(역삼로 180), 서울 강남 역삼",
    region: "서울",
    host: "누코더스 스터디 2기 (Luma 호스트 개인)",
    price: "무료",
    priceType: "free",
    link: "https://luma.com/reuf8z4u",
    linkType: "registration",
    point: "피지컬 AI를 공부하는 스터디 2기의 최종 데모 발표.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-09) — start_at 10:00Z=KST 19:00·end 12:00Z=21:00·장소(MARU 180)·is_free·승인 불필요 확인",
    jjFlag: "weekday-eve",
    curate: "exclude",
    excludeReason: "개인이 꾸린 스터디 수료 발표회로 업무 가치가 낮다. 캘린더 비노출",
  },
];

const pickCount = RADAR_EVENTS.filter((e) => e.curate === "pick").length;
const excludeCount = RADAR_EVENTS.filter((e) => e.curate === "exclude").length;

export const RADAR_META: RadarMeta = {
  generated: "2026-11-09",
  baseDate: "2026-11-09",
  rangeDays: 30,
  source:
    "2026-11-09 /radar --no-build --since 2026-11-09 --range 30 재생성 (윈도우 2026-11-09~12-09) — 직전 호 33건 중 윈도우 이전에 끝난 31건 삭제, 아직 열리는 2건(c0mpiled-17 서울·NVIDIA AI Day Seoul) 유지, 신규 20건 추가(추천 1·관심 13·제외 6)했고 최종 22건 링크 전수를 curl(-L, UA 지정)로 확인해 HTTP 200, 날짜·장소는 Luma start_at·이벤터스·티켓타코 JSON-LD·Meetup·공식 페이지에서 교차확인. 수집원: Luma 서울 디스커버, dev-event README, 이벤터스·티켓타코·Meetup, AI Tinkerers Seoul 챕터 페이지, 공식 행사 사이트, WebSearch(Claude·구글·AWS·MS 대형 행사는 11~12월 서울 일정이 확인되지 않음). link-ok 4건: AWS Community Day(참가비·세션 미표기)·Intel AI Summit(신청 마감)·Devfest AFK(소개란 비어 있음)·FDE Field Forum(제외). 탈락(지난 행사): AMD Advancing AI(11/4)·Ollama×FriendliAI(11/5)·Edge AI Day(11/6)·OBA.RUN 해커톤(11/7)·DEVS 밋업(11/6). 탈락(AI 직접성 낮음): Dev Korea #19 취약점 엔지니어링·Lenny's Newsletter 서울 밋업·Backend Meetup·DDD Seoul·AWSKRUG 컨테이너 소모임. 탈락(온라인 전용·타 지역): 온라인 공모전·웨비나·부산·광주·대전 행사. 한계: 12월 중순 이후 서울 AI 오프라인 행사는 아직 공개된 것이 적고, 정확히 확인 가능한 12월 건은 Devfest AFK(12/5)뿐이다.",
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
