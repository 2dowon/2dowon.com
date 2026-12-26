import NextImage, { type ImageProps } from "next/image";

// 1x1 크기의 회색(#eeeeee) GIF
const GRAY_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAPAAAO7u7v///yH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

/** 불러오는 동안 회색 바탕을 보여 주는 next/image */
const Image = (props: ImageProps) => {
  return <NextImage placeholder="blur" blurDataURL={GRAY_PIXEL} {...props} />;
};

export default Image;
