const wordSegmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "word" })
    : null;

const graphemeSegmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

export function countTextStats(text) {
  if (!text) {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingMinutes: 0,
    };
  }

  let words = 0;
  if (wordSegmenter) {
    for (const seg of wordSegmenter.segment(text)) {
      if (seg.isWordLike) words++;
    }
  } else {
    const matches = text.trim().match(/\S+/g);
    words = matches ? matches.length : 0;
  }

  let characters = 0;
  let charactersNoSpaces = 0;
  if (graphemeSegmenter) {
    for (const seg of graphemeSegmenter.segment(text)) {
      characters++;
      if (!/^\s+$/.test(seg.segment)) charactersNoSpaces++;
    }
  } else {
    const arr = Array.from(text);
    characters = arr.length;
    charactersNoSpaces = arr.filter((ch) => !/\s/.test(ch)).length;
  }

  const trimmed = text.trim();
  const sentences = trimmed
    ? trimmed.split(/[.!?।]+(?:\s+|$)/).filter((s) => s.trim().length > 0).length
    : 0;

  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n+/).filter((p) => p.trim().length > 0).length
    : 0;

  const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    readingMinutes,
  };
}
