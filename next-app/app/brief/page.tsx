import type { Metadata } from "next";
import { BrandMark } from "@/components/BrandLogo";
import { BriefReactions } from "@/components/BriefReactions";
import { SubscribeCTA } from "@/components/SubscribeCTA";
import { SiteFooter } from "@/components/SiteFooter";
import {
  BRIEF_ISSUES,
  BRIEF_SECTIONS,
  CURRENT_BRIEF,
  EVENTS,
  FUTURE_REPORT_PATH,
  PARTICIPATE_PATH,
  SUPPORT_GROUPS,
} from "@/lib/data";
import type { BriefArticle, SupportItem } from "@/lib/data";
import {
  parseArticle,
  shortTitle,
  splitArticleTitle,
  splitNarrative,
  splitTitle,
  toParagraphs,
  toSentences,
  readingMinutes,
} from "@/lib/brief-format";
import { sitePath } from "@/lib/paths";
import { TOKENS as T } from "@/lib/tokens";

// ─────────────────────────────────────────────────────────────
// 가독성 개편(2026-12):
//  - 호 제목은 " — " 앞의 짧은 제목만 크게, 뒤는 부제(dek)로 분리
//  - 3줄 요약(keyPoints) + AIMBA TAKE(결론)를 먼저 보여 주고, 긴 내러티브는 접어 둔다
//  - 섹션 해설은 첫 문장·마무리 문장만 보이고, 나머지는 펼쳐 읽기
//  - 기사 카드는 핵심 2문장 + "원우 관점" 시사점 + 자세히 읽기(접힘)
//  - 상단 섹션 바는 스크롤해도 따라오고, 목차는 모든 섹션을 자동으로 담는다
// ─────────────────────────────────────────────────────────────

const _split = splitTitle(CURRENT_BRIEF.title);
const HEADLINE = _split.headline;
const DEK = CURRENT_BRIEF.dek ?? _split.dek;
const ISSUE_META = BRIEF_ISSUES.find((i) => i.vol === CURRENT_BRIEF.vol);
const KEY_POINTS: string[] = (
  CURRENT_BRIEF.keyPoints && CURRENT_BRIEF.keyPoints.length > 0
    ? CURRENT_BRIEF.keyPoints
    : BRIEF_SECTIONS.slice(0, 3)
        .map((s) => (s.articles[0] ? splitArticleTitle(s.articles[0].title).main : ""))
        .filter(Boolean)
).slice(0, 3);
const MEMO_PARAGRAPHS = CURRENT_BRIEF.memoLines.flatMap((line) => toParagraphs(line, 3));
const MEMO_MINUTES = readingMinutes(CURRENT_BRIEF.memoLines.join("").length);

const NAV_LABELS: Record<string, string> = {
  ai: "AI · LLM",
  physical: "Physical AI",
  business: "Business",
  mba: "MBA",
  startup: "Startup",
  vibe: "Vibe Coding",
  rwa: "RWA",
  re: "Real Estate",
  government: "Government",
  campus: "Campus",
  events: "Events",
};

const TOC = [
  ...BRIEF_SECTIONS.map((s) => ({ id: s.id, label: s.label, count: s.articles.length })),
  ...SUPPORT_GROUPS.map((g) => ({ id: g.id, label: g.title, count: g.items.length })),
  { id: "events", label: "AI 이벤트 · 컨퍼런스", count: EVENTS.length },
];

const NAV_ITEMS = TOC.map((t) => ({ id: t.id, label: NAV_LABELS[t.id] ?? t.label }));

// 호별 동적 메타데이터 — 빌드 시 NEXT_PUBLIC_ISSUE_VOL 에 따라 CURRENT_BRIEF 가
// 바뀌므로 각 vol_YYYYMMDD.html 이 그 호 고유의 title/description/OG 텍스트를 갖는다.
const _issueTitle = `Vol.${CURRENT_BRIEF.vol} · ${HEADLINE}`;
const _issueDesc = (DEK || CURRENT_BRIEF.memoLines?.[0] || CURRENT_BRIEF.subtitle).slice(0, 155);

export const metadata: Metadata = {
  title: `${_issueTitle} — SOGANG AIMBA 7th`,
  description: _issueDesc,
  openGraph: {
    title: _issueTitle,
    description: _issueDesc,
  },
  twitter: {
    title: _issueTitle,
    description: _issueDesc,
  },
};

/** 섹션 해설: 첫 문장(리드) + 마무리 문장 + 펼침용 중간 문장 + 섹터워치 신호 */
function sectionIntro(text: string) {
  const s = toSentences(text);
  const sigIdx = s.findIndex((x) => /^(📡\s*)?섹터워치/.test(x));
  const signal = sigIdx >= 0 ? s.slice(sigIdx) : [];
  const core = sigIdx >= 0 ? s.slice(0, sigIdx) : s;
  if (core.length <= 2) {
    return { lead: core.join(" "), wrap: "", middle: [] as string[], signal };
  }
  return {
    lead: core[0],
    wrap: core[core.length - 1],
    middle: core.slice(1, -1),
    signal,
  };
}

/** "[NEW] ⏰ 제목 — 설명 (12/9 마감, 기관)" → 배지·제목·부제·메타로 분해 */
function parseSupportTitle(raw: string) {
  let t = raw.trim();
  const badges: { label: string; kind: "new" | "tag" }[] = [];
  for (;;) {
    const m = t.match(/^\[([^\]]+)\]\s*/);
    if (m) {
      badges.push({ label: m[1], kind: m[1].toUpperCase() === "NEW" ? "new" : "tag" });
      t = t.slice(m[0].length);
      continue;
    }
    if (t.startsWith("⏰")) {
      // 원본의 ⏰ 표시는 마감 메타(괄호)로 이미 보이므로 아이콘만 걷어낸다
      t = t.replace(/^⏰\s*/, "");
      continue;
    }
    break;
  }
  let meta = "";
  const pm = t.match(/\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$/);
  if (pm && pm.index !== undefined && pm.index > 0) {
    meta = pm[1];
    t = t.slice(0, pm.index).trim();
  }
  const { main, sub } = splitArticleTitle(t);
  return { badges, main, sub, meta };
}

function ArticleCard({ article, index }: { article: BriefArticle; index: number }) {
  const { main, sub } = splitArticleTitle(article.title);
  const p = parseArticle(article.desc);
  return (
    <article className="brief-card">
      <div className="brief-card-meta">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{article.source}</span>
        {p.dateline ? <span className="date">{p.dateline}</span> : null}
        <a className="src" href={article.href} target="_blank" rel="noreferrer">
          원문 ↗
        </a>
      </div>
      <h4 className="brief-card-title">
        <a href={article.href} target="_blank" rel="noreferrer">
          {main}
        </a>
      </h4>
      {sub ? <p className="brief-card-sub">{sub}</p> : null}
      {p.lead ? <p className="brief-card-lead">{p.lead}</p> : null}
      {p.take ? (
        <p className="brief-card-take">
          <b>AIMBA 시사점</b>
          {p.take}
        </p>
      ) : null}
      {p.rest.length > 0 ? (
        <details className="brief-more brief-card-more">
          <summary>자세히 읽기</summary>
          {p.rest.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </details>
      ) : null}
    </article>
  );
}

function SupportCard({ item }: { item: SupportItem }) {
  const s = parseSupportTitle(item.title);
  const inner = (
    <>
      {s.badges.length > 0 ? (
        <div className="brief-badges">
          {s.badges.map((b) => (
            <span key={b.label} className={`badge badge-${b.kind}`}>
              {b.label}
            </span>
          ))}
        </div>
      ) : null}
      <div className="brief-support-title">
        {s.main}
        {item.href ? <span className="arrow"> ↗</span> : null}
      </div>
      {s.sub ? <div className="brief-support-sub">{s.sub}</div> : null}
      {s.meta ? <div className="brief-support-meta">{s.meta}</div> : null}
    </>
  );
  return item.href ? (
    <a className="brief-support-item" href={item.href} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className="brief-support-item">{inner}</div>
  );
}

export default function BriefPage() {
  return (
    <div
      className="brief-page"
      style={{
        background: T.paper,
        color: T.ink,
        fontFamily: "var(--korean)",
      }}
    >
      <header
        className="brief-header"
        style={{
          background: T.paper,
          color: T.ink,
          padding: "28px 48px 0",
          borderBottom: `3px double ${T.ink}`,
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <div
          className="brief-topbar"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "var(--sans)",
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: T.ink3,
            paddingBottom: 12,
            borderBottom: `1px solid ${T.rule}`,
          }}
        >
          <a
            href={sitePath("/")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: T.ink,
            }}
          >
            <BrandMark tone="dark" size="small" />
            <span>HOME</span>
          </a>
          <span style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            <span>VOL. {CURRENT_BRIEF.vol}</span>
            <span>·</span>
            <span>{CURRENT_BRIEF.dateLabel}</span>
            <span>·</span>
            <span style={{ color: T.wine, fontWeight: 600 }}>● CURRENT</span>
          </span>
          <span style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href={sitePath("/contests/")}>AI Contests</a>
            <a href={sitePath(FUTURE_REPORT_PATH)}>Future Report</a>
          </span>
        </div>

        <div style={{ padding: "30px 0 22px", textAlign: "center" }}>
          <div
            style={{
              fontFamily: "var(--sans)",
              fontSize: 10,
              letterSpacing: "0.4em",
              color: T.wine,
              fontWeight: 700,
              marginBottom: 14,
            }}
          >
            SOGANG UNIVERSITY · AI MBA 7TH · 미래혁신국
          </div>
          <h1
            className="brief-title"
            style={{
              fontFamily: "var(--serif-display)",
              fontWeight: 500,
              fontStyle: "italic",
              fontSize: 76,
              lineHeight: 0.95,
              margin: 0,
              color: T.ink,
            }}
          >
            The <span style={{ color: T.wine }}>AIMBA</span> Brief
          </h1>
          <div
            className="brief-masthead-sub"
            style={{
              fontFamily: "var(--korean)",
              fontSize: 15,
              fontStyle: "italic",
              color: T.ink2,
              marginTop: 14,
              fontWeight: 300,
            }}
          >
            {CURRENT_BRIEF.subtitle}
          </div>
        </div>
      </header>

      <nav className="brief-nav" aria-label="섹션 바로가기">
        <div className="brief-nav-inner">
          {NAV_ITEMS.map((item) => (
            <a href={`#${item.id}`} key={item.id}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <main>
        <section
          className="brief-lead"
          style={{
            padding: "40px 48px 44px",
            maxWidth: 1280,
            margin: "0 auto",
            borderBottom: `1px solid ${T.rule}`,
          }}
        >
          <div
            className="brief-lead-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) 300px",
              gap: 56,
            }}
          >
            <article className="brief-lead-main">
              <div className="brief-eyebrow">
                {"This week's narrative"} · Vol. {CURRENT_BRIEF.vol}
                {ISSUE_META?.read ? (
                  <span className="muted"> · 전체 읽는 시간 {ISSUE_META.read}</span>
                ) : null}
              </div>
              <h2 className="brief-lead-title">{HEADLINE}</h2>
              {DEK ? <p className="brief-dek">{DEK}</p> : null}
              {ISSUE_META?.tags?.length ? (
                <ul className="brief-tags" aria-label="이번 호 키워드">
                  {ISSUE_META.tags.slice(0, 6).map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              ) : null}

              {KEY_POINTS.length > 0 ? (
                <div className="brief-keypoints">
                  <div className="brief-kp-label">3줄 요약</div>
                  <ol>
                    {KEY_POINTS.map((point, i) => (
                      <li key={point}>
                        <span className="kp-num">{i + 1}</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div className="brief-take">
                <div className="brief-take-label">AIMBA TAKE · 원우에게 한마디</div>
                {toParagraphs(CURRENT_BRIEF.conclusion, 2).map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {MEMO_PARAGRAPHS.length > 0 ? (
                <details className="brief-more brief-memo">
                  <summary>
                    이번 주 흐름 전체 읽기
                    <span className="hint">약 {MEMO_MINUTES}분</span>
                  </summary>
                  <div className="brief-memo-body">
                    {MEMO_PARAGRAPHS.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </details>
              ) : null}
            </article>

            <aside className="brief-aside">
              <div className="brief-aside-inner">
                <div className="brief-toc">
                  <div className="brief-toc-label">INSIDE THIS ISSUE</div>
                  <ol>
                    {TOC.map((t, i) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`}>
                          <span>
                            <span className="toc-no">{String(i + 1).padStart(2, "0")}</span>
                            {t.label}
                          </span>
                          <span className="toc-count">{t.count}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
                <a
                  href={sitePath(PARTICIPATE_PATH)}
                  style={{
                    display: "block",
                    background: T.wine,
                    color: T.paper,
                    padding: "15px 18px",
                    borderRadius: 6,
                    fontFamily: "var(--korean)",
                    fontWeight: 700,
                    marginTop: 22,
                  }}
                >
                  이번 호 피드백 남기기 →
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section
          className="brief-sections"
          style={{ padding: "22px 48px 8px", maxWidth: 1280, margin: "0 auto" }}
        >
          {BRIEF_SECTIONS.map((section, si) => {
            const intro = sectionIntro(section.narrative);
            return (
              <section
                id={section.id}
                key={section.id}
                className="brief-section-card"
                style={{
                  margin: "28px 0",
                  padding: "26px 28px",
                  background: "#fff",
                  border: `1px solid ${T.rule}`,
                  borderRadius: 10,
                }}
              >
                <div className="brief-section-head">
                  <span className="brief-section-no">{String(si + 1).padStart(2, "0")}</span>
                  <h3>{section.label}</h3>
                  <span className="brief-section-code">
                    {section.code} · {section.articles.length}건
                  </span>
                </div>
                <div className="brief-section-intro">
                  {intro.lead ? <p className="lead">{intro.lead}</p> : null}
                  {intro.wrap ? <p className="wrap">{intro.wrap}</p> : null}
                  {intro.signal.length > 0 ? (
                    <div className="brief-signal">
                      <b>SECTOR WATCH · 주간 신호</b>
                      {intro.signal.join(" ")}
                    </div>
                  ) : null}
                  {intro.middle.length > 0 ? (
                    <details className="brief-more">
                      <summary>섹션 요약 전체 보기</summary>
                      <ul>
                        {intro.middle.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </div>
                <div className="brief-article-grid">
                  {section.articles.map((article, index) => (
                    <ArticleCard key={article.title} article={article} index={index} />
                  ))}
                </div>
              </section>
            );
          })}
        </section>

        <section
          className="brief-sections"
          style={{ padding: "0 48px", maxWidth: 1280, margin: "0 auto" }}
        >
          {SUPPORT_GROUPS.map((group) => {
            const note = splitNarrative(group.note, 2);
            return (
              <section
                id={group.id}
                key={group.id}
                className="brief-section-card"
                style={{
                  margin: "28px 0",
                  padding: "26px 28px",
                  background: T.paper2,
                  border: `1px solid ${T.rule}`,
                  borderRadius: 10,
                }}
              >
                <div className="brief-section-head">
                  <h3>{group.title}</h3>
                  <span className="brief-section-code">{group.items.length}건</span>
                </div>
                <div className="brief-section-intro">
                  {note.lead ? <p className="wrap">{note.lead}</p> : null}
                  {note.rest.length > 0 ? (
                    <details className="brief-more">
                      <summary>안내 더 보기</summary>
                      {note.rest.map((para) => (
                        <p key={para} className="wrap">
                          {para}
                        </p>
                      ))}
                    </details>
                  ) : null}
                </div>
                <ul className="brief-support-list">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <SupportCard item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          <section
            id="events"
            className="brief-section-card"
            style={{
              margin: "28px 0",
              padding: "26px 28px",
              background: "#fff",
              border: `1px solid ${T.rule}`,
              borderRadius: 10,
            }}
          >
            <div className="brief-section-head">
              <h3>AI 이벤트 · 컨퍼런스 · 학술회</h3>
              <span className="brief-section-code">{EVENTS.length}건</span>
            </div>
            <div className="brief-event-grid">
              {EVENTS.map((event) => {
                const ev = parseSupportTitle(event.title);
                const inner = (
                  <>
                    <div className="brief-event-date">
                      {event.date} · {event.tag}
                      {event.link ? " ↗" : ""}
                    </div>
                    <div className="brief-event-title">{ev.main}</div>
                    {ev.sub ? <div className="brief-event-sub">{ev.sub}</div> : null}
                    {ev.meta ? <div className="brief-event-meta">{ev.meta}</div> : null}
                    <div className="brief-event-where">{event.where}</div>
                  </>
                );
                const key = `${event.date}-${event.title}`;
                return event.link ? (
                  <a
                    key={key}
                    href={event.link}
                    target="_blank"
                    rel="noreferrer"
                    className="brief-event-card"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={key} className="brief-event-card">
                    {inner}
                  </div>
                );
              })}
            </div>
          </section>

          <section
            id="participateSection"
            className="brief-section-card"
            style={{
              margin: "28px 0 40px",
              padding: "24px 28px",
              background: T.pulseBg,
              border: `1px solid ${T.rule}`,
              borderRadius: 10,
            }}
          >
            <h3 style={{ margin: 0, fontSize: 22 }}>Participate</h3>
            <p style={{ lineHeight: 1.7, color: T.ink2 }}>
              이번 호에서 가장 의미 있었던 섹션, 다음 호에서 다뤄줬으면 하는
              주제, 공유하고 싶은 기사·세미나·공고를 보내주세요.
            </p>
            <BriefReactions
              issueVol={CURRENT_BRIEF.vol}
              issueTitle={CURRENT_BRIEF.title}
            />
            <div className="button-row" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href="mailto:?subject=AIMBA%20Brief%20Feedback" style={pillStyle}>
                이번 호 피드백
              </a>
              <a href="mailto:?subject=AIMBA%20Brief%20Topic%20Suggestion" style={pillStyle}>
                다음 주제 제안
              </a>
              <a href="mailto:?subject=AIMBA%20Brief%20Tip" style={pillStyle}>
                기사·세미나 제보
              </a>
            </div>
          </section>
        </section>

        <section
          id="archive"
          style={{ padding: "0 48px 42px", maxWidth: 1280, margin: "0 auto" }}
          className="brief-sections"
        >
          <h3
            style={{
              fontFamily: "var(--serif-display)",
              fontSize: 32,
              fontWeight: 500,
              fontStyle: "italic",
              borderBottom: `2px solid ${T.ink}`,
              paddingBottom: 12,
            }}
          >
            The Archive
          </h3>
          <a
            href={sitePath("/archive/")}
            style={{
              display: "inline-block",
              marginBottom: 18,
              fontFamily: "var(--korean)",
              fontSize: 13,
              fontWeight: 600,
              color: T.wine,
            }}
          >
            토픽별로 여러 호를 가로질러 보기 →
          </a>
          <div style={{ display: "grid", gap: 0 }}>
            {BRIEF_ISSUES.map((issue) => (
              <a
                href={sitePath(issue.path)}
                key={issue.vol}
                style={{
                  display: "grid",
                  gridTemplateColumns: "90px 110px minmax(0, 1fr) 200px",
                  gap: 16,
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: `1px solid ${T.rule}`,
                }}
                className="archive-row"
              >
                <span style={{ color: T.wine, fontFamily: "var(--serif-display)", fontSize: 22 }}>
                  No. {issue.vol}
                </span>
                <span style={{ fontFamily: "var(--mono)", color: T.ink3, fontSize: 12 }}>
                  {issue.date}
                </span>
                <span className="archive-row-title">{shortTitle(issue.title)}</span>
                <span style={{ color: T.ink3, fontSize: 12, textAlign: "right" }}>
                  {issue.tags.slice(0, 2).join(" · ")}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section
          className="brief-sections"
          style={{ padding: "0 48px 48px", maxWidth: 1280, margin: "0 auto" }}
        >
          <SubscribeCTA variant="panel" />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

const pillStyle = {
  display: "inline-block",
  padding: "9px 14px",
  borderRadius: 999,
  border: `1px solid ${T.rule}`,
  background: "#fff",
  color: T.ink,
  fontSize: 13,
  fontWeight: 600,
};
