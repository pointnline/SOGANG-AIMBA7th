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
    point: "라이트닝 토크와 라이브 AI 데모, 빌더 네트워킹으로 채운 기술 데모 나이트다. 서울 빌더들이 지금 무엇을 만드는지 실물에 가깝게 볼 수 있다. 장소는 승인 후에 안내된다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "공식 페이지 재확인(HTTP 200, 2026-11-23) — JSON-LD 11/24 18:30–21:00·'Private venue' Seoul(우편번호 06142)·무료·InStock 그대로. 일정·장소 변동 없음. 상세 주소는 페이지 비공개",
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
    point: "LLM 추론 엔진 vLLM의 한국 커뮤니티 세 번째 밋업이다. 사내에서 모델을 직접 서빙할 때 필요한 추론 최적화 감각을 현업 엔지니어에게 듣는 자리다. 지금은 대기 신청만 받는다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "이벤터스 페이지 재확인(HTTP 200, 2026-11-23) — JSON-LD 11/26 18:00–22:00·드림플러스 강남·무료 그대로. 신청 버튼은 '대기신청·마감임박' 표기. 세션 상세는 동적 렌더로 미확인",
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
    point: "오래된 코드를 GitHub Copilot으로 현대화하는 과정을 노트북으로 직접 따라 하는 금요일 저녁 핸즈온이다. 사내 레거시 엑셀·스크립트를 AI로 옮겨 보는 작업의 연습장으로 쓸 만하다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "티켓타코 페이지 재확인(HTTP 200, 2026-11-23) — JSON-LD 11/27 18:00–21:00·한국마이크로소프트(종로1길 50)·무료 그대로. 일정·장소 변동 없음",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "codex-community-meetup-seoul-1127",
    title: "Codex Community Meetup: Seoul",
    date: "2026-11-27",
    dateLabel: "2026-11-27(금) 19:00–21:00",
    venue: "Oracle Korea 본사(상세 주소는 승인 후 공개), 서울",
    region: "서울",
    host: "Codex Community Korea (장소·연사 후원 Oracle Korea)",
    price: "무료(승인제, 70석)",
    priceType: "approval",
    link: "https://luma.com/ek6u1wis",
    linkType: "registration",
    point: "코딩 에이전트 Codex 한국 커뮤니티 밋업으로 최신 업데이트와 실사용 사례를 다룬다. 자연어로 DB를 조회하는 Oracle DB+Codex 세션이 있어 딜 데이터 조회 자동화의 힌트를 얻을 수 있다. 승인제라 일찍 신청해야 한다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-23) — start_at 10:00Z=KST 19:00·종료 21:00·장소명 'Oracle Korea 본사'·무료·승인제·70석·세션 4개(Codex 업데이트, Oracle 기술, Oracle DB+Codex, OCI 1인 운영기) 확인. 상세 주소는 승인 전 비공개",
    jjFlag: "weekday-eve",
    curate: "pick",
  },
  {
    id: "devin-meetup-seoul-1201",
    title: "Devin Meetup Seoul",
    date: "2026-12-01",
    dateLabel: "2026-12-01(화) 18:30–21:30",
    venue: "아키스케치 JK타워 3층(성수역 3번 출구 인근), 서울 성동",
    region: "서울",
    host: "Cognition(Devin) 커뮤니티 · Luma 호스트",
    price: "무료(승인제, 40석)",
    priceType: "approval",
    link: "https://luma.com/qg5xt98w",
    linkType: "registration",
    point: "AI 소프트웨어 엔지니어 Devin의 한국 첫 공식 밋업이다. Devin 팀의 오프닝과 제품 소개, 커뮤니티 활용 사례 발표로 구성된다. 사람 대신 코드를 끝까지 짜는 에이전트가 어디까지 왔는지 확인하는 자리다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-23) — start_at 09:30Z=KST 18:30·장소(아키스케치 JK타워 3층)·무료·승인제·40석 확인. 종료 시각은 본문 21:30, Luma 메타 21:00으로 엇갈림(본문 기준 표기). 주최 법인명은 페이지에서 특정 못 함",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "replit-self-driving-company-1203",
    title: "Become a self-driving company + workshop (Dev Korea × Replit)",
    date: "2026-12-03",
    dateLabel: "2026-12-03(목) 18:30–21:00",
    venue: "MARU180 지하 1층 이벤트홀(역삼로 180), 서울 강남 역삼",
    region: "서울",
    host: "Dev Korea · Replit",
    price: "무료(선착순, 86석)",
    priceType: "free",
    link: "https://dev-korea.com/events/replit-self-driving-company-december-2026",
    linkType: "official",
    point: "Replit으로 작은 팀용 업무 도구를 1시간 안에 만들어 배포까지 해 보는 저녁 워크숍이다. 참가자에게 Replit 구독권을 준다. 코딩 경험이 적어도 딜 관리 도구 같은 사내 앱을 직접 만들어 볼 기회다.",
    tier: 1,
    category: "빌드",
    verified: "verified",
    verifyNote: "Dev Korea 공식 페이지와 Luma(luma.com/aume0sxi) 모두 확인(HTTP 200, 2026-11-23) — 12/3 18:30–21:00·MARU180 B1 Event Hall(역삼로 180)·무료·승인 불필요·86석·Replit Ambassador 진행 확인",
    jjFlag: "weekday-eve",
    curate: "pick",
  },
  {
    id: "agentops-handson-workshop-1205",
    title: "AgentOps - 에이전트 최적화 핸즈온 워크샵",
    date: "2026-12-05",
    dateLabel: "2026-12-05(토) 12:00–17:00",
    venue: "한국마이크로소프트 13층(종로1길 50), 서울 종로",
    region: "서울",
    host: "Microsoft 커뮤니티 이벤트",
    price: "무료(30명 한정)",
    priceType: "free",
    link: "https://ticketa.co/event/275yzszz",
    linkType: "registration",
    point: "만들어 둔 AI 에이전트의 성능을 측정하고 단계적으로 끌어올리는 방법을 토요일 반나절 실습으로 배운다. Microsoft Foundry와 GitHub Copilot을 쓴다. 노트북과 Azure 구독을 준비해야 한다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "티켓타코 페이지 직접 확인(HTTP 200, 2026-11-23) — JSON-LD 12/5 12:00–17:00·한국마이크로소프트 13층·무료·30명 한정·진행자(Microsoft/GitHub 디벨로퍼 아드보캇)·준비물 확인. 접수 마감 12/4 23:59는 dev-event 목록 기준",
    jjFlag: "weekend",
    curate: "pick",
  },
  {
    id: "copilot-sandboxing-workshop-1211",
    title: "GitHub Copilot 샌드박싱 워크샵",
    date: "2026-12-11",
    dateLabel: "2026-12-11(금) 12:00–17:00",
    venue: "한국마이크로소프트 13층(종로1길 50), 서울 종로",
    region: "서울",
    host: "Microsoft 커뮤니티 이벤트",
    price: "무료(30명 한정)",
    priceType: "free",
    link: "https://ticketa.co/event/fh7781za",
    linkType: "registration",
    point: "AI 코딩 에이전트가 회사 시스템을 건드리지 못하게 격리된 실행 환경(샌드박스)에서 돌리는 법을 실습한다. 금융권처럼 보안이 중요한 조직에서 에이전트를 쓸 때 필요한 기본기다. 평일 낮이라 반차가 필요하다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "티켓타코 페이지 직접 확인(HTTP 200, 2026-11-23) — JSON-LD 12/11 12:00–17:00·한국마이크로소프트 13층·무료·30명 한정·Copilot/Docker/Azure Container Apps 샌드박스 실습 확인",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  {
    id: "moducon-2026-1212",
    title: "모두콘 2026: Deeper in AI",
    date: "2026-12-12",
    dateLabel: "2026-12-12(토) 10:00–18:00",
    venue: "이화여자대학교 ECC(이화여대길 52), 서울 서대문",
    region: "서울",
    host: "모두의연구소",
    price: "무료(사전 신청)",
    priceType: "free",
    link: "https://moducon.modulabs.co.kr/",
    linkType: "official",
    point: "모두의연구소가 여는 연례 AI 콘퍼런스로 5개 트랙이 하루 종일 돌아간다. 'AI in Work'와 'AI in Startup' 트랙에서 업무 적용 사례를 들을 수 있다. 토요일 무료 행사라 부담이 적다.",
    tier: 1,
    category: "개발",
    verified: "verified",
    verifyNote: "공식 사이트 직접 확인(HTTP 200, 2026-11-23) — JSON-LD 12/12 10:00–18:00·이화여대 ECC·price 0·주최 모두의연구소·5개 트랙·키노트 확인. 신청은 외부 폼(tally) 연결. 접수 마감 12/7 12:00는 dev-event 목록 기준",
    jjFlag: "weekend",
    curate: "pick",
  },
  {
    id: "vibe-coders-jam-base44-1212",
    title: "Vibe Coders Jam Session: feat. Base44",
    date: "2026-12-12",
    dateLabel: "2026-12-12(토) 14:00–17:00",
    venue: "Global Startup Center(상세 주소는 승인 후 공개), 서울",
    region: "서울",
    host: "Vibe Coders 커뮤니티 · Base44 (Luma 호스트)",
    price: "무료(승인제, 248석)",
    priceType: "approval",
    link: "https://luma.com/Base44seoul1211",
    linkType: "registration",
    point: "말로 지시해 앱을 만드는 바이브 코딩 도구 Base44를 써 보는 토요일 오후 잼 세션이다. 컴업 위크 기간(12/8~12) 행사로 열린다. 상세 주소가 승인 전에는 공개되지 않는다.",
    tier: 1,
    category: "빌드",
    verified: "link-ok",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-23) — start_at 05:00Z=KST 14:00·종료 17:00·장소명 'Global Startup Center'·무료·승인제·248석 확인. 상세 주소 비공개, 세부 진행 순서 미확인",
    jjFlag: "weekend",
    curate: "watch",
  },
  {
    id: "autorag-agent-conference-1214",
    title: "AutoRAG Agent 오픈소스 컨퍼런스 2026",
    date: "2026-12-14",
    dateLabel: "2026-12-14(월) 13:00–17:40 (입장 12:30)",
    venue: "섬유센터(테헤란로 518), 서울 강남",
    region: "서울",
    host: "Markr · 브레인크루 (협력 노마다마스·업스테이지, 후원 과기정통부·NIPA)",
    price: "무료(선착순)",
    priceType: "free",
    link: "https://luma.com/1j9tw0oj",
    linkType: "registration",
    point: "문서를 찾아 답하는 RAG와 에이전트를 실제로 만들고 평가·운영하는 법을 다루는 오픈소스 콘퍼런스다. 14:30부터 90분 핸즈온이 있고 업스테이지 API 크레딧 50달러를 준다. 평일 낮이라 반차가 필요하다.",
    tier: 1,
    category: "에이전트",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-23) — 12/14 12:30 입장·13:00–17:40·섬유센터(테헤란로 518)·무료·승인 불필요·주최/협력/후원·프로그램(에이전트 하네스, RAG, 평가·운영, 핸즈온 14:30–16:00) 확인",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  // ───────────── TIER 2 · 빅테크/모델사 ─────────────
  {
    id: "ms-ignite-recap-1206",
    title: "Microsoft Ignite 2026 Recap",
    date: "2026-12-06",
    dateLabel: "2026-12-06(일) 10:00–16:00",
    venue: "한국마이크로소프트 13층(종로1길 50), 서울 종로",
    region: "서울",
    host: "Microsoft MVP 커뮤니티",
    price: "무료(신청 ~12/6 10:00)",
    priceType: "free",
    link: "https://event-us.kr/msmvp/event/139823",
    linkType: "registration",
    point: "마이크로소프트 연례 행사 Ignite 2026의 발표 내용을 국내 전문가들이 정리해 주는 일요일 행사다. 세션, 핸즈온, 패널 토크로 구성된다. 회사에서 쓰는 MS 365·Copilot의 변화를 한 번에 따라잡기 좋다.",
    tier: 2,
    category: "빅테크",
    verified: "verified",
    verifyNote: "이벤터스 페이지 직접 확인(HTTP 200, 2026-11-23) — JSON-LD 12/6 10:00–16:00·한국마이크로소프트 13층·무료·신청 11/10~12/6 10:00·'세션, 핸즈온, 패널 토크' 확인. 주최명은 dev-event 목록 기준, 세션별 주제 미확인",
    jjFlag: "weekend",
    curate: "watch",
  },
  // ───────────── TIER 3 · 투자/정책/산업 ─────────────
  {
    id: "korea-fintech-week-1125",
    title: "코리아 핀테크 위크 2026",
    date: "2026-11-25",
    dateEnd: "2026-11-27",
    dateLabel: "2026-11-25(수)~11-27(금) 10:00–18:00 (11/26·27은 09:00–18:00)",
    venue: "양재 aT센터 제1·2전시장, 서울 서초",
    region: "서울",
    host: "금융위원회(주최) · 한국핀테크지원센터(주관)",
    price: "무료(사전등록 11/16 마감, 현장등록 가능)",
    priceType: "free",
    link: "https://fintechweek.or.kr/kr/",
    linkType: "official",
    point: "금융위원회가 여는 국내 최대 핀테크 박람회로 1일차 디지털금융, 2일차 비즈니스, 3일차 국민참여로 나뉜다. 금융 AI와 AI 에이전트, 디지털자산 세미나가 열려 금융 당국과 업계의 방향을 한자리에서 볼 수 있다. 사전등록은 끝났지만 현장 등록이 가능하다.",
    tier: 3,
    category: "산업",
    verified: "verified",
    verifyNote: "공식 사이트 직접 확인(HTTP 200, 2026-11-23) — 11/25~27·aT센터 제1·2전시장·관람시간·주최/주관·사전등록 마감(11/16)·현장등록 안내 확인. 입장 무료는 정책브리핑(korea.kr newsId=148975555) 근거, AI 에이전트 세미나 언급은 금융위 보도자료 근거",
    jjFlag: "multi",
    curate: "pick",
  },
  {
    id: "softwave-2026-1202",
    title: "AI x 소프트웨이브 2026 (제11회 대한민국 소프트웨어대전)",
    date: "2026-12-02",
    dateEnd: "2026-12-04",
    dateLabel: "2026-12-02(수)~12-04(금) 10:00–17:00 (입장 마감 16:30)",
    venue: "코엑스 1층 A홀(영동대로 513), 서울 강남",
    region: "서울",
    host: "소프트웨이브 조직위원회",
    price: "무료(사전등록 ~12/2 00:00, 현장등록 가능)",
    priceType: "free",
    link: "https://k-softwave.com/",
    linkType: "official",
    point: "350개사가 참가하는 국내 최대 소프트웨어 전시회다. 12/3 'AI x SoftWave 서밋'에서 AI 에이전트 실전 운영 사례를, 12/4 '디지털 에셋 코리아 서밋'에서 토큰증권(STO)·실물자산 토큰화가 자본시장에 미칠 영향을 다룬다. 12/2는 비즈니스 데이라 일반 참관은 12/3~4가 낫다.",
    tier: 3,
    category: "전시",
    verified: "verified",
    verifyNote: "공식 사이트(개요·참관안내·프로그램) 직접 확인(HTTP 200, 2026-11-23) — 12/2~4 10:00–17:00·코엑스 A홀·무료·350개사 550부스·사전등록 기간·부대행사 일정(서밋 12/3 10:00–16:00, 디지털 에셋 코리아 서밋 12/4) 확인. 프로그램은 '변경될 수 있음' 표기",
    jjFlag: "multi",
    curate: "pick",
  },
  {
    id: "opensource-festival-1202",
    title: "2026 오픈소스 페스티벌",
    date: "2026-12-02",
    dateLabel: "2026-12-02(수) 13:00–18:00",
    venue: "코엑스 401·402·403호(영동대로 513), 서울 강남",
    region: "서울",
    host: "과학기술정보통신부 · 정보통신산업진흥원(NIPA)",
    price: "무료(신청 ~11/30 18:00)",
    priceType: "free",
    link: "https://event-us.kr/SWTECH/event/140603",
    linkType: "registration",
    point: "정부가 여는 오픈소스 행사로 소프트웨어 주간에 소프트웨이브와 같은 코엑스에서 열린다. 오픈소스 활용과 참여 문화 확산이 주제다. 세부 프로그램은 확인하지 못했으니 소프트웨이브 참관 때 함께 들르는 정도가 맞다.",
    tier: 3,
    category: "정책",
    verified: "link-ok",
    verifyNote: "이벤터스 페이지 직접 확인(HTTP 200, 2026-11-23) — JSON-LD 12/2 13:00–18:00·영동대로 513 401·402·403호·무료·신청 11/19~11/30 18:00 확인. 주최 기관명은 dev-event 목록 기준(페이지 채널명은 '세미나 사무국'), 세션 프로그램 미확인",
    jjFlag: "weekday-work",
    curate: "watch",
  },
  {
    id: "agentic-payments-korea-1207",
    title: "Agentic Payments Korea",
    date: "2026-12-07",
    dateLabel: "2026-12-07(월) 18:30–21:30",
    venue: "서울(상세 주소는 등록 후 공개)",
    region: "서울",
    host: "t54 Labs · XRP Asia · XRPL Korea",
    price: "무료(선착순, 87석)",
    priceType: "free",
    link: "https://luma.com/o7uxaja6",
    linkType: "registration",
    point: "AI 에이전트가 결제와 투자를 대신하는 흐름을 다루는 저녁 밋업이다. 'AI 에이전트와 자산운용의 미래', '구조화상품으로 확장하는 AI 투자' 발표가 있다. 가상자산 업계가 주최하므로 홍보성 내용은 걸러 들어야 한다.",
    tier: 3,
    category: "산업",
    verified: "link-ok",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-23) — start_at 09:30Z=KST 18:30·종료 21:30·무료·승인 불필요·87석·발표 제목 확인. 장소는 'Seoul'까지만 공개되어 미확인",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  {
    id: "svc-seoul-ai-hackathon-1207",
    title: "2026 SVC Seoul AI 해커톤 with 현대건설",
    date: "2026-12-07",
    dateEnd: "2026-12-11",
    dateLabel: "2026-12-07(월)~12-11(금) 12/7 12:30 ~ 12/11 18:00",
    venue: "SVC Seoul 지하 1층 오픈스테이지(양화로 136), 서울 마포",
    region: "서울",
    host: "AI 해커톤 운영사무국(창업진흥원 · 현대건설 · SVC Seoul)",
    price: "무료(대학·대학원생 팀, 신청 ~11/29 23:59)",
    priceType: "free",
    link: "https://onoffmix.com/event/353176",
    linkType: "registration",
    point: "아파트 주거 생활에 쓸 AI 아이디어를 겨루는 대학·대학원생 팀 해커톤이다. 현대건설이 함께해 부동산 현장의 AI 수요를 직접 볼 수 있다. 닷새 일정이고 팀 신청이 11/29에 마감된다.",
    tier: 3,
    category: "산업",
    verified: "verified",
    verifyNote: "온오프믹스 페이지 직접 확인(HTTP 200, 2026-11-23) — JSON-LD 12/7 12:30~12/11 18:00·SVC Seoul B1 오픈스테이지(양화로 136)·무료·신청 ~11/29 23:59(외부 접수)·대상 확인. 주최 기관명은 dev-event 목록 기준, 일자별 진행 방식 미확인",
    jjFlag: "multi",
    curate: "watch",
  },
  {
    id: "comeup-2026-1209",
    title: "COMEUP 2026",
    date: "2026-12-09",
    dateEnd: "2026-12-11",
    dateLabel: "2026-12-09(수)~12-11(금) 12/9 10:00 ~ 12/11 18:00",
    venue: "코엑스 C홀 및 일대(영동대로 513), 서울 강남",
    region: "서울",
    host: "COMEUP 2026 (주최 표기는 공식 페이지에서 미확인)",
    price: "무료(사전등록 ~12/4 23:30)",
    priceType: "free",
    link: "https://www.comeup.org/",
    linkType: "official",
    point: "국내 최대 스타트업 축제로 사흘간 코엑스에서 열린다. AI 스타트업과 투자자가 모이는 자리라 인수금융·PE 관점에서 딜 소싱 감을 잡기 좋다. 사전등록은 12/4까지다.",
    tier: 3,
    category: "산업",
    verified: "link-ok",
    verifyNote: "공식 사이트(JSON-LD 12/9~12/11 COEX)와 이벤터스 등록 페이지(event-us.kr/COMEUP/event/133693) 모두 확인(HTTP 200, 2026-11-23) — 12/9 10:00~12/11 18:00·코엑스 C홀·무료·사전등록 9/15~12/4 23:30 확인. 주최 부처명과 세션별 주제는 페이지에서 확인 못 함 · 주최 기관명은 페이지에서 확인하지 못함",
    jjFlag: "multi",
    curate: "watch",
  },
  // ───────────── TIER 4 · 네트워킹 ─────────────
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
    point: "유럽 소버린 AI 사례와 AI 에이전트로 쿠버네티스 플랫폼을 운영하는 방식을 다루는 평일 저녁 소모임이다. 인프라 엔지니어 중심이라 딜 업무와 거리는 있으나 AI 에이전트 운영 흐름을 가볍게 접하는 용도다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Meetup 페이지 재확인(HTTP 200, 2026-11-23) — JSON-LD 11/26 19:00–21:10·스파크플러스 강남4호점 IR룸 11B 그대로. 참가비 7,000원은 11/9 확인값이며 오늘 페이지 메타에는 가격이 비어 있어 재확인 못 함",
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
    price: "25,000원(일반) · 20,000원 얼리버드는 마감, 신청 ~11/27 18:00",
    priceType: "paid",
    link: "https://event-us.kr/gdgcampuskorea/event/138371",
    linkType: "registration",
    point: "구글 개발자 커뮤니티 GDG의 대학생·주니어 개발자 DevFest다. 행사장이 서강대 캠퍼스라 AIMBA 동선과 겹친다. 소개란이 비어 있어 AI 프로그램 비중은 확인하지 못했다.",
    tier: 4,
    category: "네트워킹",
    verified: "link-ok",
    verifyNote: "이벤터스 페이지 재확인(HTTP 200, 2026-11-23) — JSON-LD 12/5 12:30–19:00·서강대 정하상관 J관 그대로. 20,000원 티켓은 '모집마감' 표기, 25,000원 티켓 판매 중. 프로그램은 동적 렌더로 미확인",
    jjFlag: "weekend",
    curate: "watch",
  },
  {
    id: "teamsparta-pioneers-ax-1217",
    title: "THE PIONEERS | 팀스파르타 제품조직 AX 세미나",
    date: "2026-12-17",
    dateLabel: "2026-12-17(목) 19:00–21:30",
    venue: "팀스파르타 오피스 3층(테헤란로 311), 서울 강남",
    region: "서울",
    host: "팀스파르타 제품조직",
    price: "무료(대기 신청만 가능)",
    priceType: "free",
    link: "https://event-us.kr/teamspartaproduct/event/140423",
    linkType: "registration",
    point: "교육 스타트업 팀스파르타의 제품 조직이 AI 전환(AX) 경험을 나누는 평일 저녁 세미나다. 한 조직이 일하는 방식을 AI 중심으로 바꾼 과정을 듣는 자리다. 지금은 대기 신청만 받는다.",
    tier: 4,
    category: "네트워킹",
    verified: "link-ok",
    verifyNote: "이벤터스 페이지 직접 확인(HTTP 200, 2026-11-23) — JSON-LD 12/17 19:00–21:30·팀스파르타 오피스 3층(테헤란로 311)·무료·신청 11/19~12/11 00:00·버튼 '대기신청' 확인. 발표자·세션 내용은 동적 렌더로 미확인",
    jjFlag: "weekday-eve",
    curate: "watch",
  },
  // ───────────── 제외(저품질·홍보성 등) ─────────────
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
    point: "ClickHouse 데이터베이스의 국내 운영 사례를 나누는 벤더 밋업이다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 페이지 재확인(HTTP 200, 2026-11-23) — 11/25 KST 18:30–21:30·드림플러스 강남·무료·승인제 그대로. 변동 없음",
    jjFlag: "weekday-eve",
    curate: "exclude",
    excludeReason: "데이터베이스 벤더 제품 밋업으로 AI는 사례 일부에 그친다. 캘린더 비노출",
  },
  {
    id: "aifriends-ai4science-1126",
    title: "AI프렌즈 AI4Science 심포지엄",
    date: "2026-11-26",
    dateLabel: "2026-11-26(목) 19:00–21:00",
    venue: "모두의연구소 강남캠퍼스(강남대로 324 디오슈페리움 2층), 서울 강남",
    region: "서울",
    host: "에이아이프렌즈학회",
    price: "무료(매진, 대기자 등록만 가능)",
    priceType: "free",
    link: "https://luma.com/tv1m4rqy",
    linkType: "registration",
    point: "NVIDIA·KIST·중앙대 연사가 과학 연구에 쓰는 AI를 발표하는 저녁 심포지엄이다.",
    tier: 3,
    category: "학술",
    verified: "verified",
    verifyNote: "Luma 페이지 직접 확인(HTTP 200, 2026-11-23) — start_at 10:00Z=KST 19:00·모두의연구소 강남캠퍼스·무료·매진+대기자 등록·연사 3인 확인. 종료 시각은 본문 21:00, Luma 메타 21:30으로 엇갈림",
    jjFlag: "weekday-eve",
    curate: "exclude",
    excludeReason: "이미 매진되어 대기자 등록만 가능하고 주제가 과학 연구용 AI라 업무 관련성이 낮다. 캘린더 비노출",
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
    point: "AI 전환 현장에서 FDE(고객 현장 파견 엔지니어)가 하는 일을 6인이 이야기하는 유료 포럼이다.",
    tier: 3,
    category: "교육",
    verified: "link-ok",
    verifyNote: "공식 페이지 재확인(HTTP 200, 2026-11-23) — 11/28(토)·본아카데미홀 표기 그대로. 시작·종료 시각과 가격은 페이지 본문에서 확인 못 함",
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
    price: "무료(매진, 등록 중단)",
    priceType: "free",
    link: "https://luma.com/reuf8z4u",
    linkType: "registration",
    point: "피지컬 AI를 공부하는 스터디 2기의 최종 데모 발표다.",
    tier: 4,
    category: "네트워킹",
    verified: "verified",
    verifyNote: "Luma 페이지 재확인(HTTP 200, 2026-11-23) — 12/4 KST 19:00–21:00·MARU 180 그대로. 현재 매진으로 등록 중단 상태",
    jjFlag: "weekday-eve",
    curate: "exclude",
    excludeReason: "개인이 꾸린 스터디 수료 발표회로 업무 가치가 낮고 등록도 마감됐다. 캘린더 비노출",
  },
];

const pickCount = RADAR_EVENTS.filter((e) => e.curate === "pick").length;
const excludeCount = RADAR_EVENTS.filter((e) => e.curate === "exclude").length;

export const RADAR_META: RadarMeta = {
  generated: "2026-11-23",
  baseDate: "2026-11-23",
  rangeDays: 30,
  source:
    "2026-11-23 /radar --no-build --since 2026-11-23 --range 30 재생성 (윈도우 2026-11-23~12-23) — Luma 서울 디스커버·dev-event 목록·이벤터스·티켓타코·온오프믹스·Meetup·Dev Korea와 공식 사이트(핀테크 위크·소프트웨이브·COMEUP·모두콘)를 2026-11-23에 직접 GET해 확인. 직전 호에서 이어진 8건은 날짜·장소를 다시 확인했고 신규 17건을 더했다. Eventbrite·festa는 이번 회차에 확인하지 않았다.",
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
