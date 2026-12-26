import { getPostImage } from "@/utils/mdx.utils";
import Image from "next/image";
import sharp from "sharp";

/** 마크다운 이미지에는 크기가 없으므로 파일에서 읽어 next/image에 넘긴다 */
const CustomImage = async ({
  src,
  alt = "",
  title,
  postSlug,
}: React.ComponentProps<"img"> & { postSlug?: string }) => {
  if (typeof src !== "string") {
    return null;
  }

  // 한글이나 공백이 든 경로는 MDX 변환 과정에서 인코딩된다
  const { url, filePath } = getPostImage(decodeURI(src), postSlug);

  // 외부 이미지는 크기를 알 수 없어 그대로 보여 준다
  if (!filePath) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} title={title} loading="lazy" />;
  }

  const { autoOrient } = await sharp(filePath).metadata();

  return (
    <Image
      src={url}
      alt={alt}
      title={title}
      width={autoOrient.width}
      height={autoOrient.height}
      sizes="(max-width: 599px) 100vw, 50rem"
    />
  );
};

export default CustomImage;
