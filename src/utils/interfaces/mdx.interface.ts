export interface IMetadata {
  title: string;
  date: string;
  summary: string;
  thumbnail: string;
  /** 주제 태그. 프론트매터에 배열로 작성한다 (e.g. `tags: ["react", "next.js"]`) */
  tags?: string[];
  /** 연재 글을 묶는 이름. 아직 UI는 없고 필드만 열어둔 상태 */
  series?: string;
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
  /** 작성 연도 (metadata.date에서 추출) */
  year: string;
  slug: string;
  content: string;
}

export interface IPostsByYear {
  year: string;
  posts: IPost[];
}
