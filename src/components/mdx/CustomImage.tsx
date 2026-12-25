import Image from "next/image";
import path from "path";
import sharp from "sharp";

const PUBLIC_DIR = path.join(process.cwd(), "public");

/**
 * 마크다운 이미지에는 크기가 없으므로 public의 파일에서 읽어 next/image에 넘긴다.
 * 파일이 없으면 빌드가 실패해 깨진 이미지가 배포되지 않는다.
 */
const CustomImage = async ({
  src,
  alt = "",
  title,
}: React.ComponentProps<"img">) => {
  if (typeof src !== "string") {
    return null;
  }

  // 외부 이미지는 크기를 알 수 없어 그대로 보여 준다
  if (!src.startsWith("/")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} title={title} loading="lazy" />;
  }

  // 한글이나 공백이 든 경로는 MDX 변환 과정에서 인코딩된다
  const filePath = path.join(PUBLIC_DIR, decodeURI(src));
  const { autoOrient } = await sharp(filePath).metadata();

  return (
    <Image
      src={src}
      alt={alt}
      title={title}
      width={autoOrient.width}
      height={autoOrient.height}
      sizes="(max-width: 599px) 100vw, 50rem"
    />
  );
};

export default CustomImage;
