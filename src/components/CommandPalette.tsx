import { useCallback, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  projectFilters,
  type ProjectFilterId,
} from "../data/projectFilters";

interface CommandPaletteProps {
  activeFilter: ProjectFilterId;
  onSelect: (filter: ProjectFilterId) => void;
  onOpen: () => void;
}

export default function CommandPalette({
  activeFilter,
  onSelect,
  onOpen,
}: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  }, []);

  const openPalette = useCallback(() => {
    setQuery("");
    setIsOpen(true);
    onOpen();
  }, [onOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (isOpen) {
          closePalette();
        } else {
          openPalette();
        }
      } else if (event.key === "Escape" && isOpen) {
        closePalette();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closePalette, isOpen, openPalette]);

  const normalizedQuery = query.trim().toLowerCase();
  const matchingFilters = projectFilters.filter((filter) => {
    const searchableText = [
      filter.label,
      filter.description,
      ...filter.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  function selectFirstMatch() {
    const firstMatch = matchingFilters[0];
    if (firstMatch) {
      setQuery("");
      onSelect(firstMatch.id);
      closePalette();
    }
  }

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        onClick={openPalette}
        aria-label="Open command palette"
        aria-haspopup="dialog"
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 rounded-xl border border-amber-500/10 bg-[#18181B] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-400/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
      >
        Command palette
        <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
          Ctrl K / ⌘ K
        </kbd>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-start justify-center bg-[#0E0E10]/80 px-4 pt-[12vh] backdrop-blur-md md:pt-[16vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closePalette}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="command-palette-title"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-amber-500/15 bg-[#18181B]/95 text-[#F3F4F6] shadow-[0_0_60px_rgba(245,158,11,0.12)] backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-5">
                <Search
                  size={19}
                  className="shrink-0 text-[#F59E0B]"
                  aria-hidden="true"
                />
                <label htmlFor="command-palette-search" className="sr-only">
                  Search filters and technologies
                </label>
                <input
                  ref={inputRef}
                  id="command-palette-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      selectFirstMatch();
                    }
                  }}
                  placeholder="Search filters or technologies..."
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent py-5 text-sm text-white outline-none placeholder:text-slate-500"
                />
                <motion.button
                  type="button"
                  onClick={closePalette}
                  aria-label="Close command palette"
                  whileTap={{ scale: 0.95 }}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <X size={17} aria-hidden="true" />
                </motion.button>
              </div>

              <div className="p-3">
                <p
                  id="command-palette-title"
                  className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500"
                >
                  Filter project ecosystems
                </p>
                <div className="max-h-[50vh] space-y-1 overflow-y-auto">
                  {matchingFilters.map((filter) => {
                    const isActive = filter.id === activeFilter;

                    return (
                      <motion.button
                        key={filter.id}
                        type="button"
                        aria-pressed={isActive}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setQuery("");
                          onSelect(filter.id);
                          closePalette();
                        }}
                        className={`flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 ${
                          isActive
                            ? "bg-amber-500/10 text-white"
                            : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        <span>
                          <span className="block text-sm font-medium">
                            {filter.label}
                          </span>
                          <span className="mt-1 block text-xs text-slate-500">
                            {filter.description}
                          </span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                            isActive
                              ? "border-amber-500/40 text-amber-300"
                              : "border-white/10 text-slate-500"
                          }`}
                        >
                          {isActive ? "Active" : "Select"}
                        </span>
                      </motion.button>
                    );
                  })}
                  {matchingFilters.length === 0 && (
                    <p className="px-3 py-8 text-center text-sm text-slate-400">
                      No matching filters. Try “AWS”, “MERN”, or “MongoDB”.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[11px] text-slate-500">
                <span>Choose an ecosystem to filter the canvas</span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-white/10 px-1.5 py-0.5">
                    Enter
                  </kbd>
                  to select
                </span>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
