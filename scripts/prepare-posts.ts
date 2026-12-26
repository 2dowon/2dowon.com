/**
 * 글과 짧은 글을 모두 읽고 검사해 JSON 파일 하나로 저장한다. `pnpm build`가 `next build`보다 먼저 부른다.
 * Node가 TypeScript를 그대로 실행하므로, 여기서 부르는 파일은 서로를 `.ts`까지 적어 불러오고 타입은 `import type`으로 가져와야 한다.
 */
import fs from "fs";
import { loadPreparedPosts } from "../src/utils/mdx.utils.ts";
import { loadNotes } from "../src/utils/note.util.ts";
import {
  getSources,
  PREPARED_PATH,
  type IPrepared,
} from "../src/utils/prepared.util.ts";

const prepared: IPrepared = {
  // 읽는 사이에 고친 글도 알아채도록 읽기 전에 적어 둔다
  sources: getSources(),
  posts: loadPreparedPosts(),
  notes: loadNotes(),
};

fs.writeFileSync(PREPARED_PATH, JSON.stringify(prepared));

console.log(
  `글 ${prepared.posts.length}편과 짧은 글 ${prepared.notes.length}편을 준비했습니다`,
);
