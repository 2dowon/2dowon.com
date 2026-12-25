"use client";

import NextImage, { ImageProps } from "next/image";
import { memo } from "react";

const defaultBlurImageProps = {
  placeholder: "blur",
  // 1x1 크기의 회색(#eeeeee) GIF
  blurDataURL:
    "data:image/gif;base64,R0lGODlhAQABAPAAAO7u7v///yH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==",
} as const;

const Image = (props: ImageProps) => {
  const { width, height, fill } = props;

  // 'Image with src "..." is smaller than 40x40. Consider removing the "placeholder='blur'" property to improve performance' warning
  const useBlurPlaceHolder = !(
    !fill &&
    Number(width) <= 40 &&
    Number(height) <= 40
  );

  const newProps: ImageProps = Object.assign(
    {},
    useBlurPlaceHolder ? defaultBlurImageProps : {},
    props,
  );

  return <NextImage {...newProps} />;
};

export default memo(Image);
