import { useRef, useState } from "react";
import type { ISearchItem } from "./searchItems.util";

/** 검색 색인을 처음 부를 때 한 번만 받는다. 받지 못했으면 다시 부를 때 새로 받는다 */
export const useSearchIndex = () => {
  const [items, setItems] = useState<ISearchItem[]>();
  const [isFailed, setIsFailed] = useState(false);
  const isRequested = useRef(false);

  const loadIndex = async () => {
    if (isRequested.current) {
      return;
    }

    isRequested.current = true;
    setIsFailed(false);

    try {
      const response = await fetch("/search.json");
      if (!response.ok) {
        throw new Error(`검색 색인 응답 ${response.status}`);
      }
      setItems(await response.json());
    } catch {
      isRequested.current = false;
      setIsFailed(true);
    }
  };

  return { items, isFailed, loadIndex };
};
