import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { domMax, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, Search, X } from "lucide-react";
import { activeTools, categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { getClosestTools, searchTools } from "../../utils/search.js";

function HighlightText({ text, query }) {
  const q = (query || "").trim();
  if (!q) return text;
  const tokens = q.split(/\s+/).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (tokens.length === 0) return text;
  const re = new RegExp(`(${tokens.join("|")})`, "ig");
  const parts = String(text).split(re);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark key={idx} className="rounded bg-[#C8FF2E] px-0.5 text-[#111115]">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  const matches = useMemo(() => searchTools(activeTools, query), [query]);
  const isFallback = query.trim().length > 0 && matches.length === 0;
  const displayList = useMemo(
    () => (isFallback ? getClosestTools(activeTools, 4) : matches),
    [isFallback, matches]
  );

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement;
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    } else if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  if (!open) return null;

  const safeIndex = displayList.length > 0 ? Math.min(activeIndex, displayList.length - 1) : -1;

  const handleSelect = (tool) => {
    setQuery("");
    setActiveIndex(0);
    onClose();
    navigate(tool.route);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (displayList.length > 0) {
        setActiveIndex((prev) => (prev + 1) % displayList.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (displayList.length > 0) {
        setActiveIndex((prev) => (prev - 1 + displayList.length) % displayList.length);
      }
      return;
    }
    if (e.key === "Enter" && safeIndex >= 0 && displayList[safeIndex]) {
      e.preventDefault();
      handleSelect(displayList[safeIndex]);
      return;
    }
    if (e.key === "Tab" && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <LazyMotion features={domMax}>
      <div
        className="fixed inset-0 z-50 flex items-start justify-center bg-[#111115]/75 px-4 pt-16 sm:pt-24"
        onClick={onClose}
      >
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search tools"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={handleKeyDown}
          className="studio-shadow w-full max-w-xl overflow-hidden rounded-[20px] border border-line bg-surface"
        >
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Try “tax”, “shrink photo”, “count letters”, or “timer”…"
              aria-label="Search tools"
              className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] text-muted hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-2">
            {isFallback && (
              <div className="px-3 py-2 text-xs font-semibold text-muted">
                No exact match for &ldquo;{query}&rdquo; — closest tools:
              </div>
            )}
            <m.ul layout role="listbox" aria-label="Matching tools" className="space-y-1">
              {displayList.map((tool, index) => {
                const cat = categoryById[tool.category];
                const isSelected = index === safeIndex;
                return (
                  <m.li key={tool.id} layout role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(tool)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`flex w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left transition-colors ${
                        isSelected ? "bg-[#C8FF2E] text-[#111115]" : "hover:bg-surface-2"
                      }`}
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-ink"
                        style={{
                          backgroundColor: cat?.fill || "#C8FF2E",
                          color: cat?.textOnFill || "#111115",
                        }}
                      >
                        <ToolIcon name={tool.icon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-base font-bold">
                          <HighlightText text={tool.action} query={query} />
                        </span>
                        <span
                          className={`block truncate text-xs ${
                            isSelected ? "text-[#111115]/80" : "text-muted"
                          }`}
                        >
                          <HighlightText text={tool.name} query={query} /> · {tool.example}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </m.li>
                );
              })}
            </m.ul>
          </div>
        </m.div>
      </div>
    </LazyMotion>
  );
}
