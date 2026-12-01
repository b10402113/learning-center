// Teaching prose: one Han character or one English word counts as one unit.
// Punctuation, whitespace, URLs, headings, code and display math are excluded.
const URL = /https?:\/\/[^\s\p{Script=Han}，。！？；：「」『』、()\[\]{}<>]+/gu;
const withoutURLs = text => String(text).replace(URL, url => " ".repeat(url.length));
export function sentenceLength(text) {
  return (withoutURLs(text).match(/\p{Script=Han}|[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*/gu) ?? []).length;
}

export function longSentences(markdown, limit = 30) {
  const article = String(markdown).replace(/\r\n/g, "\n");
  const warnings = [];
  let paragraphStart = null;
  let paragraphEnd = 0;
  let startLine = 1;
  let lineOffset = 0;
  let fence = null;
  let math = false;
  const flush = () => {
    if (paragraphStart === null) return;
    const text = article.slice(paragraphStart, paragraphEnd);
    let offset = 0;
    for (const sentence of withoutURLs(text).split(/(?<=[。！？!?])|(?<=\.)(?=\s|$)/u)) {
      const length = sentenceLength(sentence);
      if (length > limit) {
        const raw = text.slice(offset, offset + sentence.length);
        const leading = raw.length - raw.trimStart().length;
        const start = paragraphStart + offset + leading;
        const end = paragraphStart + offset + raw.trimEnd().length;
        warnings.push({ line: startLine, start, end, length, text: article.slice(start, end) });
      }
      offset += sentence.length;
    }
    paragraphStart = null;
  };
  for (const [index, line] of article.split("\n").entries()) {
    const currentOffset = lineOffset;
    lineOffset += line.length + 1;
    const match = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (new RegExp(`^\\s*${fence[0]}{${fence.length},}\\s*$`).test(line)) fence = null;
      continue;
    }
    if (match) { flush(); fence = match[1]; continue; }
    if (line.trim().startsWith("$$")) {
      flush();
      if (!(line.trim().length > 2 && line.trim().endsWith("$$"))) math = !math;
      continue;
    }
    if (math) continue;
    if (!line.trim() || /^\s*(?:#{1,6}\s|<!--|!\[|\{\{POLISH_)/.test(line)) { flush(); continue; }
    if (/^\s*(?:[-*+] |\d+[.)] )/.test(line)) flush();
    if (paragraphStart === null) {
      const content = line.replace(/^\s*(?:>\s*|[-*+] |\d+[.)] )/, "");
      paragraphStart = currentOffset + line.length - content.length;
      startLine = index + 1;
    }
    paragraphEnd = currentOffset + line.length;
  }
  flush();
  return warnings;
}
