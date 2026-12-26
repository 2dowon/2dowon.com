# 2dowon blog

[www.2dowon.com](https://www.2dowon.com)의 소스 코드입니다. Next.js App Router와 MDX로 만들었습니다.

## 실행하기

Node.js 24와 pnpm 10을 씁니다.

```bash
pnpm install
pnpm dev
```

| 명령어           | 하는 일                         |
| ---------------- | ------------------------------- |
| `pnpm dev`       | 개발 서버를 켠다                |
| `pnpm build`     | 배포용으로 빌드한다             |
| `pnpm lint`      | ESLint로 코드를 검사한다        |
| `pnpm typecheck` | 타입을 검사한다                 |
| `pnpm format`    | Prettier로 코드 모양을 정리한다 |

PR을 올리면 GitHub Actions가 린트, 타입, 코드 모양을 검사합니다.

## 글 쓰기

`post` 폴더에 글마다 폴더를 만들고, 그 안에 `index.mdx`와 이미지를 함께 둡니다. 폴더 이름이 그대로 `/post/글-주소`가 됩니다.

```
post/글-주소/
  index.mdx
  cover.png
```

```mdx
---
title: "글 제목"
date: "2025-03-17"
tags: ["react", "next.js"]
summary: "목록과 공유 미리보기에 보이는 한 줄 요약"
thumbnail: "./cover.png"
---

본문
```

- `title`, `date`, `summary`가 빠지거나 `date`가 `YYYY-MM-DD`가 아니면 빌드가 멈춥니다.
- `thumbnail`은 적지 않아도 됩니다. 줄째로 빼면 제목과 날짜로 이미지를 만들어 씁니다. 줄을 남기고 값을 비우면 빌드가 멈춥니다.
- 이미지는 글 폴더에 두고 `thumbnail`과 본문에 `./그림.png`로 적습니다. 개발 서버와 빌드가 시작될 때 `public/static/post`로 복사되니 그 폴더는 고치지 않습니다.
- 여러 곳에서 쓰는 이미지는 `public/static/images`에 두고 `/static/images/...`로 적어도 됩니다. 어느 쪽이든 파일이 없으면 빌드가 멈춥니다.
- 새 태그의 표시 이름은 `src/data/tag.const.ts`에 추가합니다. 없으면 소문자로 보입니다.
- `<Callout type="note" title="제목">`으로 강조 상자를 넣을 수 있습니다. `type`은 `note`, `tip`, `quote`, `danger` 중 하나입니다.

## 짧은 글 쓰기

`note` 폴더에 `글-주소.mdx` 파일을 만듭니다. 폴더가 없으면 새로 만듭니다. 파일 이름이 그대로 `/notes/글-주소`가 됩니다.

```mdx
---
title: "글 제목"
date: "2025-03-17"
---

본문
```

- 요약과 썸네일은 필요 없습니다. `tags`는 넣고 싶을 때만 `["react"]`처럼 적습니다.
- `title`이나 `date`가 빠지거나 `date`가 따옴표로 감싼 `YYYY-MM-DD`가 아니면 빌드가 멈춥니다.
- `/notes`와 Timeline에 보이고, RSS에는 들어가지 않습니다.

## 폴더 구조

```
post/            글마다 폴더 하나 (MDX와 이미지)
note/            짧은 글 (MDX)
public/static/   이미지
src/
  app/           페이지, RSS, 사이트맵
  components/    컴포넌트
  data/          이력, 옛 블로그, TIL, 태그 이름, 사이트 정보
  styles/        전역·본문·코드 블록 스타일
  utils/         글 읽기, 목차, 타임라인, 날짜
```

About과 Timeline의 이력은 `src/data/resume.const.ts` 한 곳에서 고칩니다.
