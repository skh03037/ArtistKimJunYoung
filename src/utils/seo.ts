// SEO 유틸리티: 무제 작품 판별, 문장/어절 단위 메타 설명 생성, RSS 날짜/XML 포맷팅

export interface ArtworkLike {
  id: number | string;
  title?: string;
  info?: string;
  description?: string;
  year?: string;
}

/**
 * 제목이 단순 숫자이고 재료/크기(info)와 해설(description)이 모두 비어 있는
 * 미완성(무제) 작품인지 판별합니다.
 * 추후 artworks.js에 제목이나 해설을 입력하면 자동으로 색인 대상에 복귀합니다.
 */
export function isUntitledArtwork(work: ArtworkLike): boolean {
  const title = (work.title || '').trim();
  const info = (work.info || '').trim();
  const desc = (work.description || '').trim();
  return /^\d+$/.test(title) && info.length === 0 && desc.length === 0;
}

/**
 * 화면 본문(작품 해설/칼럼 원문)은 수정하지 않고,
 * <meta name="description">과 Open Graph 요약만 maxLength 이내에서
 * 문장 또는 어절 경계에 맞춰 깔끔하게 정리합니다.
 */
export function buildMetaDescription(rawText: string, maxLength = 150): string {
  const normalized = (rawText || '').replace(/\s+/g, ' ').trim();
  if (!normalized) return '';
  if (normalized.length <= maxLength) return normalized;

  const sliced = normalized.slice(0, maxLength);

  // 1) maxLength의 60% 이후에 온전한 문장 종결(. ! ?)이 있으면 그 위치에서 자름
  const sentenceEndRegex = /[.!?](?=\s|$)/g;
  let lastSentenceEnd = -1;
  let match: RegExpExecArray | null;
  while ((match = sentenceEndRegex.exec(sliced)) !== null) {
    if (match.index >= Math.floor(maxLength * 0.6)) {
      lastSentenceEnd = match.index + 1;
    }
  }
  if (lastSentenceEnd !== -1) {
    return sliced.slice(0, lastSentenceEnd).trim();
  }

  // 2) 문장 종결이 없으면 마지막 공백(어절 경계)에서 자르고 말줄임(…) 추가
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace >= Math.floor(maxLength * 0.5) ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[,·\-–—:;]+$/, '').trim()}…`;
}

/**
 * 'YYYY.MM' 또는 'YYYY.MM.DD' 형식 문자열을 RSS 2.0 RFC 822 날짜(UTC)로 변환합니다.
 */
export function toRfc822Date(dateStr?: string): string {
  if (!dateStr) return new Date().toUTCString();
  const parts = dateStr.trim().split('.').map((p) => Number(p));
  const year = parts[0] || new Date().getUTCFullYear();
  const month = (parts[1] || 1) - 1;
  const day = parts[2] || 1;
  return new Date(Date.UTC(year, month, day, 0, 0, 0)).toUTCString();
}

export function toSortTimestamp(dateStr?: string): number {
  if (!dateStr) return 0;
  const parts = dateStr.trim().split('.').map((p) => Number(p));
  const year = parts[0] || 0;
  const month = (parts[1] || 1) - 1;
  const day = parts[2] || 1;
  return Date.UTC(year, month, day, 0, 0, 0);
}

export function escapeXml(value: string): string {
  return (value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
