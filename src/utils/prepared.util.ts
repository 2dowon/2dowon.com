import fs from "fs";
import path from "path";
import type { IPreparedPost } from "./interfaces/mdx.interface";
import type { INote } from "./note.util";

/** `scripts/prepare-posts.ts`가 빌드 전에 만드는 파일. git에는 올리지 않는다 */
export const PREPARED_PATH = path.join(process.cwd(), "prepared-posts.json");

export interface IPrepared {
  /** 준비할 때의 `getSources()` */
  sources: string[];
  posts: IPreparedPost[];
  notes: INote[];
}

/**
 * 글 파일의 이름과 고친 시각. 글을 준비한 뒤에 바뀐 것이 있는지 내용을 읽지 않고 알아본다.
 * turbopackIgnore가 없으면 Turbopack이 저장소의 모든 파일을 서버 함수에 담는다.
 */
export function getSources(): string[] {
  return ["post", "note"]
    .filter((dir) => fs.existsSync(/* turbopackIgnore: true */ dir))
    .flatMap((dir) =>
      fs
        .readdirSync(/* turbopackIgnore: true */ dir, {
          recursive: true,
          encoding: "utf-8",
        })
        .filter((fileName) => path.extname(fileName) === ".mdx")
        .map((fileName) => path.join(dir, fileName)),
    )
    .map((filePath) => {
      const { mtimeMs } = fs.statSync(/* turbopackIgnore: true */ filePath);
      return `${filePath} ${mtimeMs}`;
    });
}

let prepared: IPrepared | undefined;

/** 준비된 글을 한 번만 읽는다. 없거나 오래되었으면 옛 글이 배포되지 않도록 빌드를 멈춘다 */
export function readPrepared(): IPrepared {
  if (prepared) {
    return prepared;
  }

  if (!fs.existsSync(PREPARED_PATH)) {
    throw new Error(
      "준비된 글(prepared-posts.json)이 없습니다. `next build` 대신 `pnpm build`로 빌드해야 합니다",
    );
  }

  const content: IPrepared = JSON.parse(
    fs.readFileSync(PREPARED_PATH, "utf-8"),
  );

  // 배포된 뒤에는 파일의 시각이 달라지므로 빌드할 때만 견준다
  if (
    process.env.NEXT_PHASE === "phase-production-build" &&
    content.sources.join() !== getSources().join()
  ) {
    throw new Error(
      "글을 준비한 뒤에 post나 note의 파일이 바뀌었습니다. `pnpm build`로 다시 빌드해야 합니다",
    );
  }

  prepared = content;
  return prepared;
}
