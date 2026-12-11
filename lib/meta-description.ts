/**
 * Fit copy into a search-result description (~160 chars) without
 * rewriting it: keep whole sentences that fit, else cut at a word.
 */
export function metaDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").replace(/…$/, "").trim();
  if (clean.length <= max) return clean;

  // Split only where end punctuation is followed by a space, so "1.00%" stays whole.
  const sentences = clean.split(/(?<=[.!?]["”’)]*)\s+/);
  let out = "";
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > max) break;
    out = next;
  }
  if (out.length >= 60) return out;

  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "")}…`;
}
