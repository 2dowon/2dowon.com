export interface ISearchItem {
  /** 결과에 그대로 보여 주는 글의 종류 */
  type: "글" | "짧은 글" | "TIL";
  title: string;
  /** YYYY-MM-DD */
  date: string;
  href: string;
  /** 태그 이름이나 분류 */
  labels: string[];
  summary?: string;
}

/** 제목 아래에 보여 주는 태그·분류와 요약 */
export const getItemDescription = ({ labels, summary }: ISearchItem) =>
  [...labels, summary].filter(Boolean).join(" · ");

/** 검색어의 낱말이 모두 들어 있는 글을 찾아, 제목에 많이 들어 있는 순으로 반환한다 */
export const searchItems = (
  items: ISearchItem[],
  query: string,
): ISearchItem[] => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) {
    return [];
  }

  return items
    .map((item) => {
      const title = item.title.toLowerCase();
      const text = `${title}\n${getItemDescription(item).toLowerCase()}`;

      return {
        item,
        isMatched: words.every((word) => text.includes(word)),
        titleMatchCount: words.filter((word) => title.includes(word)).length,
      };
    })
    .filter(({ isMatched }) => isMatched)
    .sort((a, b) => b.titleMatchCount - a.titleMatchCount)
    .map(({ item }) => item);
};
