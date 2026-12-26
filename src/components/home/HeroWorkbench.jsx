import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Search, Sparkles, Upload } from "lucide-react";
import { toolById } from "../../registry/index.js";
import { detectSmartSuggestion, useSmartPayload } from "../../hooks/useSmartPayload.js";

const PLACEHOLDERS = [
  "Add GST to a price, or paste JSON…",
  "Drop a photo to make it smaller…",
  "Paste a link to turn it into a QR code…",
  "Count words and letters in an essay…",
  "Start a 25:00 focus timer…",
];

const FLOATING_OBJECTS = [
  {
    id: "gst-calculator",
    pos: "left-4 top-8 -rotate-6",
    anim: "th-float-slow",
    bg: "#FFB800",
    badge: "₹1,180",
    renderVisual: () => (
      <div className="font-mono text-[11px] leading-tight text-[#14123A]">
        <div className="opacity-70">GST 18%</div>
        <div className="font-bold">₹1,180</div>
      </div>
    ),
  },
  {
    id: "qr-generator",
    pos: "right-6 top-10 rotate-6",
    anim: "th-float-slower",
    bg: "#FF7A2F",
    badge: "QR",
    renderVisual: () => (
      <div className="grid grid-cols-3 gap-0.5 rounded bg-white p-1 border border-[#14123A]">
        {[1, 1, 1, 1, 0, 1, 1, 0, 1].map((v, i) => (
          <span key={i} className="h-1.5 w-1.5" style={{ backgroundColor: v ? "#14123A" : "transparent" }} />
        ))}
      </div>
    ),
  },
  {
    id: "json-formatter",
    pos: "left-10 bottom-8 rotate-3",
    anim: "th-float-slower",
    bg: "#14123A",
    badge: "JSON",
    dark: true,
    renderVisual: () => (
      <span className="font-mono text-xs font-bold text-[#3DDC97]">{"{ a: 1 }"}</span>
    ),
  },
  {
    id: "image-compressor",
    pos: "right-12 bottom-10 -rotate-3",
    anim: "th-float-slow",
    bg: "#FF5C8A",
    badge: "600 KB",
    renderVisual: () => (
      <span className="font-display text-xs font-bold text-[#14123A]">4 MB → 600 KB</span>
    ),
  },
  {
    id: "pomodoro-timer",
    pos: "left-1/4 -bottom-3 rotate-2",
    anim: "th-float-slow",
    bg: "#3DDC97",
    badge: "25:00",
    renderVisual: () => (
      <span className="font-mono text-xs font-bold text-[#14123A]">25:00 Focus</span>
    ),
  },
];

export function HeroWorkbench() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [suggestion, setSuggestion] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [paused, setPaused] = useState(false);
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
    }, 3200);
    return () => clearInterval(id);
  }, [focused]);

  // Pause floating animations when tab is hidden or hero is off-screen
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);

    let obs;
    if (heroRef.current && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entries) => setPaused(!entries[0]?.isIntersecting || document.hidden),
        { threshold: 0.05 }
      );
      obs.observe(heroRef.current);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      obs?.disconnect();
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setMouseOffset({ x, y });
  };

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
      onMouseMove={handleMouseMove}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`relative overflow-hidden border-b-[1.5px] border-ink bg-cobalt py-14 text-white sm:py-20 lg:py-24 ${
        paused ? "th-tab-hidden" : ""
      }`}
    >
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Floating interactive tool objects (desktop only, never covering search) */}
        <div className="pointer-events-none hidden lg:block">
          {FLOATING_OBJECTS.map((obj, idx) => {
            const t = toolById[obj.id];
            if (!t) return null;
            const depth = idx % 2 === 0 ? 1 : -0.7;
            return (
              <Link
                key={obj.id}
                to={t.route}
                viewTransition
                style={{
                  transform: `translate3d(${mouseOffset.x * depth}px, ${mouseOffset.y * depth}px, 0)`,
                }}
                className={`pointer-events-auto group absolute ${obj.pos} z-10 transition-transform duration-200 hover:scale-105`}
              >
                <span className="sr-only">{t.action}</span>
                <div
                  aria-hidden="true"
                  className={`${obj.anim} workbench-shadow flex items-center gap-2 rounded-[14px] border-[1.5px] border-ink px-3.5 py-2`}
                  style={{ backgroundColor: obj.bg }}
                >
                  {obj.renderVisual()}
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none mt-1.5 block rounded-md bg-[#14123A] px-2 py-0.5 text-center text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {t.action}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="relative z-20 mx-auto max-w-2xl text-center">
          <h1
            className="font-display font-extrabold leading-[1.03] tracking-tight text-white"
            style={{ fontSize: "clamp(2.5rem, 6.5vw, 4.75rem)" }}
          >
            What do you want to do?
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base text-white/90 sm:text-lg">
            Every tool runs right here in your browser. Drop a photo, paste JSON or a link, or search by task.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className={`workbench-shadow mx-auto mt-8 flex flex-col gap-2 rounded-[18px] border-[1.5px] border-ink bg-surface p-2 text-ink transition-transform sm:flex-row sm:items-center ${
              dragging ? "scale-[1.02] ring-4 ring-marigold" : ""
            }`}
          >
            <div className="flex flex-1 items-center gap-2 px-2">
              {dragging ? (
                <Upload className="h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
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
                    ? "Drop your image or text here…"
                    : PLACEHOLDERS[placeholderIdx]
                }
                className="min-h-[48px] w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-ink bg-cobalt px-6 py-2 font-semibold text-white transition-transform active:scale-95"
            >
              Find tool
            </button>
          </form>

          {suggestion && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={handleApplySuggestion}
                className="workbench-shadow inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] border-ink bg-marigold px-5 py-2 text-sm font-bold text-[#14123A] transition-transform hover:-translate-y-0.5"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{suggestion.label}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
