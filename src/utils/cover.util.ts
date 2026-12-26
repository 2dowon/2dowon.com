/** 자동 썸네일에서 제목이 차지하는 폭 (px) */
export const COVER_TITLE_WIDTH = 1000;
export const COVER_TITLE_LINE_HEIGHT = 1.3;

// 큰 글자부터 맞춰 보고, 줄 수를 넘으면 다음 크기로 내려간다
const TITLE_SIZES = [
  { fontSize: 80, maxLines: 3 },
  { fontSize: 60, maxLines: 4 },
];

// Pretendard Bold의 글자 폭 (em). 한글은 모두 같고, 영문은 글자마다 달라 넉넉히 잡는다
const SPACE_WIDTH = 0.23;
const LATIN_WIDTH = 0.65;
const HANGUL_WIDTH = 0.87;

const getWordWidth = (word: string) =>
  [...word].reduce(
    (width, char) => width + (/[!-~]/.test(char) ? LATIN_WIDTH : HANGUL_WIDTH),
    0,
  );

/** 단어 사이에서만 줄을 바꿀 때 몇 줄이 되는지 어림한다. 한 줄보다 긴 단어는 여러 줄로 센다 */
function countLines(words: string[], fontSize: number) {
  const maxWidth = COVER_TITLE_WIDTH / fontSize;
  let lines = 0;
  let lineWidth = Infinity;

  words.forEach((word) => {
    const width = getWordWidth(word);
    if (lineWidth + SPACE_WIDTH + width <= maxWidth) {
      lineWidth += SPACE_WIDTH + width;
      return;
    }
    lines += Math.ceil(width / maxWidth);
    lineWidth = width > maxWidth ? Infinity : width;
  });

  return lines;
}

/** 제목을 단어로 나누고 알맞은 글자 크기를 고른다. 가장 작은 글자로도 넘치면 뒤를 말줄임표로 줄인다 */
export function fitCoverTitle(title: string) {
  const words = title.trim().split(/\s+/);
  const fit = TITLE_SIZES.find(
    ({ fontSize, maxLines }) => countLines(words, fontSize) <= maxLines,
  );
  if (fit) {
    return { words, ...fit };
  }

  const { fontSize, maxLines } = TITLE_SIZES[TITLE_SIZES.length - 1];
  const kept = [...words];
  const withEllipsis = () => [...kept.slice(0, -1), `${kept.at(-1)}…`];
  while (kept.length > 1 && countLines(withEllipsis(), fontSize) > maxLines) {
    kept.pop();
  }

  return { words: withEllipsis(), fontSize, maxLines };
}
