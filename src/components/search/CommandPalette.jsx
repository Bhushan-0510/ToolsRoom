import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { domAnimation, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, Search, X } from "lucide-react";
import { activeTools, categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { searchTools } from "../../utils/search.js";

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(activeTools, query), [query]);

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

  const safeIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : -1;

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
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
      return;
    }
    if (e.key === "Enter" && safeIndex >= 0 && results[safeIndex]) {
      e.preventDefault();
      handleSelect(results[safeIndex]);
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
    <LazyMotion features={domAnimation}>
      <div
        className="fixed inset-0 z-50 flex items-start justify-center bg-[#111016]/60 px-4 pt-16 sm:pt-24"
        onClick={onClose}
      >
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search tools"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={handleKeyDown}
          className="workbench-shadow w-full max-w-xl overflow-hidden rounded-[20px] border-[1.5px] border-ink bg-surface"
        >
          <div className="flex items-center gap-3 border-b-[1.5px] border-line px-4 py-3">
            <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="Search tools (e.g. gst, json, qr, compress)…"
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
            {results.length === 0 ? (
              <div className="p-6 text-center">
                <p className="font-semibold text-ink">No matching tools found</p>
                <p className="mt-1 text-sm text-muted">
                  Try another keyword like &ldquo;gst&rdquo;, &ldquo;json&rdquo;, &ldquo;word&rdquo;, or &ldquo;timer&rdquo;.
                </p>
              </div>
            ) : (
              <ul role="listbox" aria-label="Matching tools" className="space-y-1">
                {results.map((tool, index) => {
                  const cat = categoryById[tool.category];
                  const isSelected = index === safeIndex;
                  return (
                    <li key={tool.id} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onClick={() => handleSelect(tool)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`flex w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left transition-colors ${
                          isSelected ? "bg-highlight text-[#17161D]" : "hover:bg-bg"
                        }`}
                      >
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-ink text-[#17161D]"
                          style={{ backgroundColor: cat?.fill || "#C6F432" }}
                        >
                          <ToolIcon name={tool.icon} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-base font-bold">
                            {tool.name}
                          </span>
                          <span
                            className={`block truncate text-xs ${
                              isSelected ? "text-[#17161D]/80" : "text-muted"
                            }`}
                          >
                            {tool.description}
                          </span>
                        </span>
                        <span className="hidden font-mono text-xs uppercase sm:inline">
                          {cat?.name}
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </m.div>
      </div>
    </LazyMotion>
  );
}
