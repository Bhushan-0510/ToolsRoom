import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowUpRight, Search, ShieldCheck, Sparkles, Upload } from "lucide-react";
import { activeTools, categoryById, toolById } from "../../registry/index.js";
import { detectSmartSuggestion, useSmartPayload } from "../../hooks/useSmartPayload.js";
import { searchTools } from "../../utils/search.js";

const PLACEHOLDERS = [
  "Try “tax”, “json”, “shrink photo”, or “timer”…",
  "Drop a photo or paste JSON / URL…",
  "Count words and letters in an essay…",
  "Generate a QR code for a link…",
];

export function HeroWorkbench() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [suggestion, setSuggestion] = useState(null);
  const [dragging, setDragging] = useState(false);
  const heroRef = useRef(null);
  const navigate = useNavigate();
  const { setSmartPayload } = useSmartPayload();

  useEffect(() => {
    if (focused) return undefined;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const id = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length);
    }, 3400);
    return () => clearInterval(id);
  }, [focused]);

  const liveMatches = useMemo(() => {
    if (!query.trim() || suggestion) return [];
    return searchTools(activeTools, query).slice(0, 4);
  }, [query, suggestion]);

  const handleQueryChange = (val) => {
    setQuery(val);
    setSuggestion(detectSmartSuggestion(val, null));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const files = e.dataTransfer?.files;
    const droppedText = e.dataTransfer?.getData("text/plain");
    const detected = detectSmartSuggestion(droppedText || query, files);
    if (detected) {
      setSuggestion(detected);
    }
  };

  const handleApplySuggestion = () => {
    if (!suggestion) return;
    const targetTool = toolById[suggestion.toolId];
    if (!targetTool) return;
    setSmartPayload({
      toolId: suggestion.toolId,
      type: suggestion.type,
      value: suggestion.value,
      file: suggestion.file,
    });
    navigate(targetTool.route);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (suggestion && suggestion.type === "text" && query.trim().length >= 20) {
      handleApplySuggestion();
      return;
    }
    const q = query.trim();
    navigate(q ? `/tools?q=${encodeURIComponent(q)}` : "/tools");
  };

  return (
    <section
      ref={heroRef}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className="relative overflow-hidden border-b border-[#262632] bg-[#111115] py-12 text-[#FAF8F3] sm:py-16 lg:py-20"
    >
      <div className="studio-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-aura pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left: Asymmetric Editorial Headline & Search */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2C2C3A] bg-[#1B1B24] px-3.5 py-1.5 text-xs font-semibold text-[#C8FF2E]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>100% browser-side · Zero uploads · Free forever</span>
          </div>

          <h1
            className="mt-5 font-display font-extrabold leading-[1.02] tracking-tight text-[#FAF8F3]"
            style={{ fontSize: "clamp(2.5rem, 5.4vw, 4.5rem)" }}
          >
            Everything you need. One toolkit.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A6A3B8] sm:text-lg">
            Simple, powerful and free tools for everyday tasks, creativity, study and development.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className={`mt-7 flex flex-col gap-2 rounded-[16px] border bg-[#1A1A23] p-2 transition-all sm:flex-row sm:items-center ${
              dragging
                ? "border-[#C8FF2E] ring-2 ring-[#C8FF2E]/50"
                : "border-[#2F2F3E] focus-within:border-[#8B5CF6]"
            }`}
          >
            <div className="flex flex-1 items-center gap-2.5 px-2.5">
              {dragging ? (
                <Upload className="h-5 w-5 shrink-0 text-[#C8FF2E]" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5 shrink-0 text-[#A6A3B8]" aria-hidden="true" />
              )}
              <label htmlFor="hero-search" className="sr-only">
                Search tools or paste content
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={
                  dragging
                    ? "Drop an image or text here…"
                    : PLACEHOLDERS[placeholderIdx]
                }
                className="min-h-[46px] w-full bg-transparent text-base text-[#FAF8F3] placeholder:text-[#8E8BA3] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-[12px] bg-[#C8FF2E] px-6 py-2 font-display text-sm font-extrabold text-[#111115] transition-transform hover:opacity-95 active:scale-95"
            >
              Find tool
            </button>
          </form>

          {/* Smart Drop / Paste Suggestion */}
          {suggestion && (
            <div className="mt-3">
              <button
                type="button"
                onClick={handleApplySuggestion}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#111115] bg-[#C8FF2E] px-4 py-2 text-sm font-bold text-[#111115] transition-transform hover:-translate-y-0.5"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{suggestion.label}</span>
              </button>
            </div>
          )}

          {/* Live Search Suggestions */}
          {liveMatches.length > 0 && (
            <div className="mt-3 rounded-[16px] border border-[#2C2C3A] bg-[#16161E] p-2">
              <ul className="space-y-1">
                {liveMatches.map((tool) => {
                  const cat = categoryById[tool.category];
                  return (
                    <li key={tool.id}>
                      <Link
                        to={tool.route}
                        className="flex items-center justify-between gap-3 rounded-[10px] px-3 py-2 text-sm text-[#FAF8F3] transition-colors hover:bg-[#22222E]"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: cat?.fill }}
                            aria-hidden="true"
                          />
                          <span className="font-semibold">{tool.action}</span>
                          <span className="text-xs text-[#A6A3B8]">({tool.name})</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#A6A3B8]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Right: Layered Interactive Tool Preview Stack */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <Link
            to="/tools/gst-calculator"
            viewTransition
            className="group rounded-[18px] border border-[#2C2C3A] bg-[#181822] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#C8FF2E]"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#C8FF2E] px-2.5 py-0.5 text-xs font-bold text-[#111115]">
                Calculators
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#A6A3B8] group-hover:text-[#C8FF2E]" aria-hidden="true" />
            </div>
            <p className="mt-2.5 font-display text-lg font-bold text-[#FAF8F3]">
              Add GST to a price
            </p>
            <div className="mt-2 flex items-center justify-between rounded-[10px] bg-[#111115] px-3 py-2 font-mono text-xs text-[#FAF8F3]">
              <span className="text-[#A6A3B8]">₹1,000 + 18%</span>
              <span className="font-bold text-[#C8FF2E]">₹1,180.00</span>
            </div>
          </Link>

          <Link
            to="/tools/json-formatter"
            viewTransition
            className="group rounded-[18px] border border-[#2C2C3A] bg-[#181822] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#6D4AFF] px-2.5 py-0.5 text-xs font-bold text-white">
                Developer
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#A6A3B8] group-hover:text-[#6D4AFF]" aria-hidden="true" />
            </div>
            <p className="mt-2.5 font-display text-lg font-bold text-[#FAF8F3]">
              Clean up messy JSON
            </p>
            <div className="mt-2 rounded-[10px] bg-[#111115] px-3 py-2 font-mono text-xs text-[#DDD6FE]">
              {'{ "strict": true, "errors": "line:col" }'}
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-3.5 sm:col-span-2 lg:col-span-1">
            <Link
              to="/tools/qr-generator"
              viewTransition
              className="group rounded-[18px] border border-[#2C2C3A] bg-[#181822] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#34D399]"
            >
              <span className="inline-block rounded-full bg-[#34D399] px-2.5 py-0.5 text-xs font-bold text-[#111115]">
                Everyday
              </span>
              <p className="mt-2 font-display text-base font-bold text-[#FAF8F3]">
                Link → QR code
              </p>
            </Link>

            <Link
              to="/tools/word-counter"
              viewTransition
              className="group rounded-[18px] border border-[#2C2C3A] bg-[#181822] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#FF6B4A]"
            >
              <span className="inline-block rounded-full bg-[#FF6B4A] px-2.5 py-0.5 text-xs font-bold text-[#111115]">
                Text
              </span>
              <p className="mt-2 font-display text-base font-bold text-[#FAF8F3]">
                Count words live
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
