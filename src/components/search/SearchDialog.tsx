"use client";

import { Search, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { searchItems, type ISearchItem } from "./searchItems.util";
import SearchResultItem from "./SearchResultItem";

interface ISearchDialogProps {
  /** 아직 받지 못했으면 없다 */
  items?: ISearchItem[];
  isFailed: boolean;
  onRetry: () => void;
  onClose: () => void;
}

const LIST_ID = "search-results";
const getOptionId = (index: number) => `search-result-${index}`;

const SearchDialog = ({
  items,
  isFailed,
  onRetry,
  onClose,
}: ISearchDialogProps) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = items ? searchItems(items, query) : [];
  const hasResults = results.length > 0;

  const close = () => dialogRef.current?.close();

  useEffect(() => {
    // 첫 번째 입력 요소인 검색어 칸에 초점이 간다
    dialogRef.current?.showModal();

    // 브라우저의 뒤로 가기로 화면이 바뀌어도 닫는다
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  const getStatus = () => {
    if (isFailed) {
      return "검색 목록을 불러오지 못했습니다.";
    }
    if (!items) {
      return "검색 목록을 불러오는 중입니다.";
    }
    if (!query.trim()) {
      return `${items.length}편을 제목, 요약, 태그로 찾습니다.`;
    }
    if (!hasResults) {
      return `"${query.trim()}"에 맞는 글이 없습니다.`;
    }
    return `${results.length}편을 찾았습니다.`;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    setActiveIndex(0);
    listRef.current?.scrollTo({ top: 0 });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    // 한글을 조합하는 중의 키는 글자를 끝맺는 데 쓰인다. 사파리는 isComposing 대신 229로 알려 준다
    const isComposing = event.nativeEvent.isComposing || event.keyCode === 229;
    if (isComposing || !hasResults) {
      return;
    }

    const options = listRef.current?.querySelectorAll("a") ?? [];

    if (event.key === "Enter") {
      event.preventDefault();
      options[activeIndex]?.click();
      return;
    }

    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) {
      return;
    }

    event.preventDefault();
    const nextIndex = (activeIndex + step + results.length) % results.length;
    setActiveIndex(nextIndex);
    options[nextIndex]?.scrollIntoView({ block: "nearest" });
  };

  const handleRetry = () => {
    onRetry();
    // 버튼이 사라지므로 초점을 옮겨 둔다
    inputRef.current?.focus();
  };

  const handleSelect = (event: MouseEvent<HTMLAnchorElement>) => {
    const isNewTab =
      event.currentTarget.target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey;

    // 새 탭으로 열 때는 돌아와서 이어 찾을 수 있게 남겨 둔다
    if (!isNewTab) {
      close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="검색"
      onClose={onClose}
      // 안쪽 영역이 창을 가득 채우므로 dialog가 직접 눌리면 바깥을 누른 것이다
      onClick={(event) => event.target === event.currentTarget && close()}
      className="mx-auto mt-[4.5rem] w-[calc(100%-2rem)] max-w-[36rem] rounded-[0.8rem] border border-gray-1 bg-background text-foreground shadow-xl backdrop:bg-black/40 pc:mt-[7rem]"
    >
      <div className="flex max-h-[70dvh] flex-col">
        <div className="flex items-center gap-x-[0.6rem] border-b border-gray-1 pr-[0.5rem] pl-[1rem]">
          <Search
            aria-hidden
            className="h-[1.1rem] w-[1.1rem] shrink-0 text-gray-5"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="검색어"
            aria-autocomplete="list"
            aria-expanded={hasResults}
            aria-controls={hasResults ? LIST_ID : undefined}
            aria-activedescendant={
              hasResults ? getOptionId(activeIndex) : undefined
            }
            placeholder="검색어를 입력하세요"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="go"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="min-w-0 flex-1 bg-transparent py-[0.9rem] text-base outline-none placeholder:text-gray-4"
          />
          <button
            type="button"
            aria-label="닫기"
            onClick={close}
            className="flex h-[2.25rem] w-[2.25rem] shrink-0 items-center justify-center rounded-[0.4rem] text-gray-6 transition-colors hover:bg-slate-100"
          >
            <X aria-hidden className="h-[1.1rem] w-[1.1rem]" />
          </button>
        </div>

        <div className="flex items-center gap-x-[0.6rem] px-[1rem] py-[0.7rem] text-sm text-gray-6">
          <p role="status" className="min-w-0 break-words">
            {getStatus()}
          </p>
          {isFailed && (
            <button
              type="button"
              onClick={handleRetry}
              className="shrink-0 text-primary-blue underline-offset-4 hover:underline"
            >
              다시 시도
            </button>
          )}
        </div>

        {hasResults && (
          <div
            ref={listRef}
            id={LIST_ID}
            role="listbox"
            aria-label="검색 결과"
            className="min-h-0 overflow-y-auto overscroll-contain px-[0.5rem] pb-[0.5rem]"
          >
            {results.map((item, index) => (
              <SearchResultItem
                key={item.href}
                id={getOptionId(index)}
                item={item}
                isActive={index === activeIndex}
                onClick={handleSelect}
                onMouseMove={() => setActiveIndex(index)}
              />
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
};

export default SearchDialog;
