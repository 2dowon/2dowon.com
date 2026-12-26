export interface IMetadata {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  /** 이미지 주소. 프론트매터에 적지 않으면 제목과 날짜로 만든 `/post/<slug>/cover.png`가 들어간다 */
  thumbnail: string;
  /** 주제 태그. 프론트매터에 배열로 작성한다 (e.g. `tags: ["react", "next.js"]`) */
  tags: string[];
}

export interface ITag {
  name: string;
  count: number;
}

export interface ITocItem {
  /** 헤딩 id를 가리키는 해시 링크 (e.g. `#제목`) */
  url: string;
  title: string;
  items?: ITocItem[];
}

export interface IPost {
  metadata: IMetadata;
  slug: string;
  content: string;
}

/** 본문에서 미리 계산해 두는 값 */
export interface IReadingInfo {
  readingMinutes: number;
  toc: ITocItem[];
}

export interface IPreparedPost extends IPost, IReadingInfo {}
