"use client";

import { Search } from "lucide-react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import SearchDialog from "./SearchDialog";
import { useSearchIndex } from "./useSearchIndex";

/** 누르거나 ⌘K(Ctrl+K)를 치면 검색창을 연다 */
const SearchButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { items, isFailed, loadIndex } = useSearchIndex();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const open = () => {
    loadIndex();
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    // 사파리는 버튼을 눌러도 초점을 주지 않아 브라우저가 되돌려 주지 못한다
    buttonRef.current?.focus();
  };

  const handleShortcut = useEffectEvent((event: KeyboardEvent) => {
    // 한글 입력 상태에서는 key가 "ㅏ"일 수 있어 자판의 위치로 확인한다
    const isShortcut =
      event.code === "KeyK" &&
      (event.metaKey || event.ctrlKey) &&
      !event.shiftKey &&
      !event.altKey;

    if (isShortcut) {
      event.preventDefault();
      open();
    }
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => handleShortcut(event);

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label="검색"
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        title="검색 (⌘K, Ctrl+K)"
        onClick={open}
        onMouseEnter={loadIndex}
        className="flex h-[2.25rem] w-[2.25rem] shrink-0 items-center justify-center rounded-[0.4rem] text-gray-6 transition-colors hover:bg-slate-100"
      >
        <Search aria-hidden className="h-[1.2rem] w-[1.2rem]" />
      </button>

      {isOpen && (
        <SearchDialog
          items={items}
          isFailed={isFailed}
          onRetry={loadIndex}
          onClose={handleClose}
        />
      )}
    </>
  );
};

export default SearchButton;
