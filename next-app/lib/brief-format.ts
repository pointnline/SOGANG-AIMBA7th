// 브리프 가독성 헬퍼 — 자동 작성된 긴 문장을 "짧은 제목 + 부제 + 문단"으로 나눈다.
// 데이터(data.ts)를 바꾸지 않아도 렌더 단계에서 읽기 좋은 구조가 나오도록 하는 안전장치다.

/** "짧은 제목 — 긴 설명…" 형태의 호 제목을 제목/부제로 나눈다. */
export function splitTitle(title: string): { headline: string; dek: string } {
  const t = (title ?? "").trim();
  const idx = t.indexOf(" — ");
  if (idx > 0 && idx <= 60) {
    return {
      headline: t.slice(0, idx).trim(),
      dek: t
        .slice(idx + 3)
        .replace(/[…]+$/u, "")
        .replace(/\.{3}$/u, "")
        .trim(),
    };
  }
  return { headline: t, dek: "" };
}

/** 아카이브·홈 카드용 짧은 제목 */
export function shortTitle(title: string): string {
  return splitTitle(title).headline;
}

/** 기사 제목 "본제 — 부제"를 나눈다. */
export function splitArticleTitle(title: string): { main: string; sub: string } {
  const t = (title ?? "").trim();
  const idx = t.indexOf(" — ");
  if (idx > 0) return { main: t.slice(0, idx).trim(), sub: t.slice(idx + 3).trim() };
  return { main: t, sub: "" };
}

/** 한국어 문장 단위로 자른다. 소수점(0.01%)·약어는 자르지 않는다. */
export function toSentences(text: string): string[] {
  const t = (text ?? "").replace(/\s+/g, " ").trim();
  if (!t) return [];
  const parts = t.split(/(?<=(?:[다요죠음임함됨까]|\)|”|'|")[.!?])\s+/u);
  return parts.map((s) => s.trim()).filter(Boolean);
}

/** 문장 배열을 n문장씩 묶어 짧은 문단으로 만든다. */
export function toParagraphs(text: string, perParagraph = 2): string[] {
  const s = toSentences(text);
  const out: string[] = [];
  for (let i = 0; i < s.length; i += perParagraph) {
    out.push(s.slice(i, i + perParagraph).join(" "));
  }
  return out;
}

export interface ParsedArticle {
  dateline: string; // "12월 4일"
  lead: string; // 카드에 바로 보이는 핵심 1~2문장
  rest: string[]; // 펼쳐서 읽는 나머지 문단
  take: string; // "원우 관점" 시사점 문장
}

/**
 * 기사 요약(desc)을 카드용으로 분해한다.
 * - 첫 문장 "12월 4일 OO가 보도한 내용입니다." → 날짜만 메타로 올리고 본문에서는 뺀다.
 * - "원우 관점에서는 …" 문장 → 별도 시사점 줄로 뺀다.
 */
export function parseArticle(desc: string, leadSentences = 2): ParsedArticle {
  let s = toSentences(desc);
  let dateline = "";
  if (s[0] && /^\d{1,2}월\s?\d{1,2}일.{0,60}내용입니다[.]?$/u.test(s[0])) {
    dateline = (s[0].match(/^\d{1,2}월\s?\d{1,2}일/u) ?? [""])[0];
    s = s.slice(1);
  }
  let take = "";
  const ti = s.findIndex((x) => /^(AIMBA\s)?원우\s?관점에서(는)?/u.test(x));
  if (ti >= 0) {
    take = s[ti].replace(/^(AIMBA\s)?원우\s?관점에서(는)?\s*/u, "").trim();
    s = [...s.slice(0, ti), ...s.slice(ti + 1)];
  }
  const lead = s.slice(0, leadSentences).join(" ");
  const restSentences = s.slice(leadSentences);
  const rest: string[] = [];
  for (let i = 0; i < restSentences.length; i += 3) {
    rest.push(restSentences.slice(i, i + 3).join(" "));
  }
  return { dateline, lead, rest, take };
}

/** 섹션 해설을 "보이는 앞부분"과 "펼쳐 읽는 뒷부분"으로 나눈다. */
export function splitNarrative(
  text: string,
  visibleSentences = 2
): { lead: string; rest: string[] } {
  const s = toSentences(text);
  const lead = s.slice(0, visibleSentences).join(" ");
  const restS = s.slice(visibleSentences);
  const rest: string[] = [];
  for (let i = 0; i < restS.length; i += 2) rest.push(restS.slice(i, i + 2).join(" "));
  return { lead, rest };
}

/** 대략적인 읽기 시간(분). 한국어 분당 약 500자 기준. */
export function readingMinutes(chars: number): number {
  return Math.max(1, Math.round(chars / 500));
}
