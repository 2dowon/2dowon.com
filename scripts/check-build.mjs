// 빌드한 결과를 서버로 켜서 화면을 모두 열어 보고, 열리지 않는 주소가 있으면 빌드를 멈춘다.
// `pnpm build`에 이어서 돌기 때문에, 여기서 실패하면 Vercel 배포도 멈춘다.
import next from "next";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const TIMEOUT_MS = 30_000;
const MAX_REDIRECTS = 5;

const HTML_ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

/** `&amp;`나 `&#x27;`처럼 적힌 글자를 되돌린다 */
const unescapeHtml = (text) =>
  text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (entity, hex, dec, name) =>
    hex || dec
      ? String.fromCodePoint(hex ? parseInt(hex, 16) : Number(dec))
      : (HTML_ENTITIES[name] ?? entity),
  );

/** "%"를 잘못 적은 주소는 그대로 둔다 */
const decode = (text) => {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
};

/** 코드 블록의 글자는 `&lt;a`처럼 적혀 있어 태그로 잡히지 않는다 */
const getTags = (html) =>
  Array.from(
    html
      .replace(/<(script|style)\b.*?<\/\1>|<!--.*?-->/gis, "")
      .matchAll(/<([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^"'>])*)>/gi),
    ([, name, attributes]) => ({
      name,
      attributes: Object.fromEntries(
        Array.from(
          attributes.matchAll(/([^\s"'=]+)="([^"]*)"/g),
          ([, key, value]) => [key, unescapeHtml(value)],
        ),
      ),
    }),
  );

const getXmlTexts = (xml, tagName) =>
  Array.from(
    xml.matchAll(new RegExp(`<${tagName}>([^<]*)</${tagName}>`, "g")),
    ([, text]) => unescapeHtml(text.trim()),
  );

/** `next start`와 같은 서버를 이 프로세스 안에서 켠다. 그래서 어떻게 끝나든 서버가 남지 않는다 */
async function startServer() {
  process.env.NODE_ENV = "production";

  // 포트를 0으로 두면 비어 있는 포트를 쓴다
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");

  const { address: hostname, port } = server.address();
  const app = next({ hostname, port, httpServer: server });
  await app.prepare();

  const handle = app.getRequestHandler();
  server.on("request", (request, response) => handle(request, response));

  return `http://${hostname}:${port}`;
}

/** 검색 엔진처럼 robots.txt에서 사이트맵을 찾는다. 우리 도메인도 이 주소로 안다 */
async function findSitemapUrl() {
  const response = await fetch(`${serverUrl}/robots.txt`);
  const address = /^Sitemap: (.+)$/m.exec(await response.text())?.[1];
  if (!address) {
    throw new Error("robots.txt에 사이트맵 주소가 없습니다");
  }
  return new URL(address);
}

/** 우리 사이트의 주소만 URL로 바꾼다. 바깥 주소면 undefined를 돌려준다 */
function getSiteUrl(address, from = "/") {
  const url = URL.parse(address, sitemapUrl.origin + from);
  const { host } = sitemapUrl;
  if (!url || ![host, host.replace(/^www\./, "")].includes(url.host)) {
    return;
  }

  // next/image는 원본이 열리는지만 본다. 크기를 바꾼 이미지까지 만들면 빌드가 길어진다
  if (url.pathname === "/_next/image") {
    return getSiteUrl(url.searchParams.get("url") ?? "", from);
  }

  return url;
}

async function request(path, redirectCount = 0) {
  const response = await fetch(serverUrl + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const body = await response.text();

  const location = response.headers.get("location");
  if (location && redirectCount < MAX_REDIRECTS) {
    const url = getSiteUrl(location, path);
    return {
      // 바깥 사이트로 보내는 주소는 따라가지 않는다
      ...(url
        ? await request(url.pathname + url.search, redirectCount + 1)
        : { status: 200, type: "", body: "", tags: [] }),
      isRedirected: true,
    };
  }

  const type = response.headers.get("content-type") ?? "";
  return {
    status: response.status,
    type,
    body,
    tags: type.startsWith("text/html") ? getTags(body) : [],
  };
}

const responses = new Map();

/** 같은 주소는 한 번만 연다 */
function open(path) {
  if (!responses.has(path)) {
    responses.set(
      path,
      request(path).catch(({ message }) => ({
        status: message,
        type: "",
        body: "",
        tags: [],
      })),
    );
  }
  return responses.get(path);
}

const problems = [];

/** `kind`는 주소가 적힌 자리의 이름, `from`은 그 주소가 적힌 화면이나 파일이다 */
const addProblem = (address, reason, kind, from) =>
  problems.push({ title: `${decode(address)}\n  ${reason}`, kind, from });

async function checkAddress(address, kind, from) {
  const url = getSiteUrl(address, from);
  if (!url) {
    return;
  }

  const path = url.pathname + url.search;
  const { status, type, tags, isRedirected } = await open(path);

  if (status !== 200) {
    const reason =
      status === 404 ? "없는 주소입니다" : "열었더니 오류가 났습니다";
    addProblem(path, `${reason} (${status})`, kind, from);
    return;
  }

  if (["사이트맵", "RSS"].includes(kind) && isRedirected) {
    const reason = "다른 주소로 넘어갑니다. 넘어간 주소를 적어야 합니다";
    addProblem(path, reason, kind, from);
  }

  if (["og:image", "이미지"].includes(kind) && !type.startsWith("image/")) {
    addProblem(path, `이미지가 아닙니다 (${type})`, kind, from);
  }

  // "#top"은 제목이 없어도 맨 위로 간다
  const id = decode(url.hash.slice(1));
  if (
    id &&
    id !== "top" &&
    type.startsWith("text/html") &&
    !tags.some(({ attributes }) => attributes.id === id)
  ) {
    addProblem(path + url.hash, "그 화면에 이 제목이 없습니다", kind, from);
  }
}

/** 화면 하나에 적힌 링크와 이미지를 모두 검사한다 */
async function checkPage(path) {
  const { tags } = await open(path);

  await Promise.all(
    tags.flatMap(({ name, attributes }) => {
      const { href, src, rel, property, content } = attributes;

      return [
        property === "og:image" && checkAddress(content, "og:image", path),
        // preload는 화면에 있는 이미지를 미리 받으려고 React가 넣은 것이다
        href && rel !== "preload" && checkAddress(href, "링크", path),
        src && checkAddress(src, name === "img" ? "이미지" : "파일", path),
      ];
    }),
  );
}

/** 빌드한 화면의 목록. "/_not-found"처럼 Next.js가 스스로 만든 화면은 뺀다 */
async function getBuiltPages() {
  const { routes } = JSON.parse(
    await readFile(".next/prerender-manifest.json", "utf-8"),
  );
  const pages = Object.entries(routes)
    .filter(
      ([route, { routeType }]) =>
        routeType === "page" && !route.startsWith("/_"),
    )
    .map(([route, { srcRoute }]) => ({
      path: route.split("/").map(encodeURIComponent).join("/"),
      // 글, 짧은 글, 태그처럼 내용에 따라 늘어나는 화면
      isFromContent: route !== srcRoute,
    }));

  if (pages.length === 0) {
    throw new Error("빌드한 화면을 찾지 못했습니다");
  }
  return pages;
}

/** 문제를 `problems`에 모으고, 검사한 화면의 수를 반환한다 */
async function checkBuild() {
  const [sitemap, feed, builtPages] = await Promise.all([
    open(sitemapUrl.pathname),
    open("/feed.xml"),
    getBuiltPages(),
  ]);
  const sitemapAddresses = getXmlTexts(sitemap.body, "loc");
  const sitemapPaths = new Set(
    sitemapAddresses.map((address) => getSiteUrl(address)?.pathname),
  );

  for (const { path, isFromContent } of builtPages) {
    if (isFromContent && !sitemapPaths.has(path)) {
      const reason = "화면은 있는데 사이트맵에 없습니다";
      addProblem(path, reason, "사이트맵", sitemapUrl.pathname);
    }
  }

  const pagePaths = new Set(
    [...sitemapPaths, ...builtPages.map(({ path }) => path)].filter(Boolean),
  );

  await Promise.all([
    checkAddress(sitemapUrl.href, "사이트맵", "/robots.txt"),
    checkAddress("/feed.xml", "RSS", "/"),
    ...sitemapAddresses.map((address) =>
      checkAddress(address, "사이트맵", sitemapUrl.pathname),
    ),
    ...getXmlTexts(feed.body, "link").map((address) =>
      checkAddress(address, "RSS", "/feed.xml"),
    ),
    ...Array.from(pagePaths, checkPage),
  ]);

  return pagePaths.size;
}

/** 문제가 같으면 하나로 묶고, 그 주소가 적힌 곳을 종류별로 보여 준다 */
function printProblems() {
  const groups = Map.groupBy(problems, ({ title }) => title);

  const messages = Array.from(groups, ([title, places]) => {
    const lines = Array.from(
      Map.groupBy(places, ({ kind }) => kind),
      ([kind, items]) => {
        const pages = new Set(items.map(({ from }) => decode(from)));
        return `  - ${kind}: ${[...pages].sort().join(", ")}`;
      },
    );
    return [title, ...lines.sort()].join("\n");
  });

  console.error(
    `\n빌드한 결과에 문제가 ${groups.size}개 있어 멈춥니다.\n\n${messages.sort().join("\n\n")}\n`,
  );
}

let serverUrl;
let sitemapUrl;

try {
  const startedAt = performance.now();
  serverUrl = await startServer();
  sitemapUrl = await findSitemapUrl();
  const pageCount = await checkBuild();

  if (problems.length > 0) {
    printProblems();
    process.exit(1);
  }

  const seconds = ((performance.now() - startedAt) / 1000).toFixed(1);
  console.log(
    `\n✓ 화면 ${pageCount}개를 열어 봤고, 거기 적힌 주소가 모두 열립니다 (주소 ${responses.size}개, ${seconds}초)`,
  );
  process.exit();
} catch (error) {
  // Next.js 서버가 처리하지 못한 오류를 기록만 하고 넘겨서, 직접 끝내지 않으면 빌드가 끝나지 않는다
  console.error(error);
  process.exit(1);
}
