import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { activeTools, categoryById, toolById } from "../../registry/index.js";
import { detectSmartSuggestion, useSmartPayload } from "../../hooks/useSmartPayload.js";
import { searchTools } from "../../utils/search.js";

export function HeroWorkbench() {
  const [query, setQuery] = useState("");
  const [suggestion, setSuggestion] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const navigate = useNavigate();
  const { setSmartPayload } = useSmartPayload();

  const liveMatches = useMemo(() => {
    if (!query.trim() || suggestion) return [];
    return searchTools(activeTools, query).slice(0, 5);
  }, [query, suggestion]);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setParallax({ x, y });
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
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className="bg-bg py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left: Expressive Typography & Wide Search */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink bg-[#F3CF4D] px-3 py-1 font-mono text-xs font-semibold text-[#191A1C]">
            <span>THE UTILITY PLAYGROUND</span>
          </div>

          <h1
            className="mt-4 font-display font-bold leading-[1.02] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.5rem, 5.2vw, 4.25rem)" }}
          >
            Small tools.
            <br />
            <span className="font-editorial font-normal">Big time</span> saved.
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Useful little utilities for the things you do every day. Everything runs locally in your browser.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className={`studio-shadow mt-6 flex flex-col gap-2 rounded-[12px] border border-ink bg-surface p-1.5 sm:flex-row sm:items-center ${
              dragging ? "ring-2 ring-[#365DCE]" : ""
            }`}
          >
            <div className="flex flex-1 items-center gap-2.5 px-2.5">
              <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <label htmlFor="hero-search" className="sr-only">
                Search tools or paste content
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder={
                  dragging
                    ? "Drop an image or text here…"
                    : "Search tools (gst, json, word counter, qr, timer)…"
                }
                className="min-h-[44px] w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none sm:text-base"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[9px] bg-[#191A1C] px-5 py-2 font-display text-sm font-bold text-[#F4F0E7] transition-opacity hover:opacity-90"
            >
              Find tool
            </button>
          </form>

          {suggestion && (
            <div className="mt-3">
              <button
                type="button"
                onClick={handleApplySuggestion}
                className="studio-shadow inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-ink bg-[#A9D2BD] px-4 py-1.5 text-sm font-bold text-[#191A1C]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{suggestion.label}</span>
              </button>
            </div>
          )}

          {liveMatches.length > 0 && (
            <div className="studio-shadow mt-2 rounded-[12px] border border-ink bg-surface p-1.5">
              <ul className="space-y-0.5">
                {liveMatches.map((tool) => {
                  const cat = categoryById[tool.category];
                  return (
                    <li key={tool.id}>
                      <Link
                        to={tool.route}
                        className="flex items-center justify-between gap-3 rounded-[8px] px-3 py-2 text-sm text-ink no-underline transition-colors hover:bg-surface-muted"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-ink/40"
                            style={{ backgroundColor: cat?.fill }}
                            aria-hidden="true"
                          />
                          <span className="font-semibold">{tool.name}</span>
                          <span className="hidden text-xs text-muted sm:inline">
                            — {tool.description}
                          </span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Right: Physical Workspace Composition of Miniature Tool Previews */}
        <div className="relative lg:col-span-6">
          <div className="grid gap-3.5 sm:grid-cols-2">
            {/* Coral Percentage / GST Card */}
            <Link
              to="/tools/gst-calculator"
              style={{
                transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
              }}
              className="th-float-gentle studio-shadow group rounded-[14px] border border-ink bg-[#F05B3F] p-4 text-[#191A1C] no-underline transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between font-mono text-xs font-bold">
                <span>01 · GST</span>
                <span>18%</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold">₹1,180.00</p>
              <p className="mt-1 text-xs font-medium text-[#191A1C]">
                ₹1,000 base + ₹180 tax
              </p>
            </Link>

            {/* Cobalt / Ink JSON Code Panel */}
            <Link
              to="/tools/json-formatter"
              style={{
                transform: `translate3d(${parallax.x * -0.4}px, ${parallax.y * 0.3}px, 0)`,
              }}
              className="th-float-gentle-alt studio-shadow group rounded-[14px] border border-ink bg-[#191A1C] p-4 text-[#F4F0E7] no-underline transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between font-mono text-xs text-[#A9D2BD]">
                <span>02 · JSON</span>
                <span>strict</span>
              </div>
              <pre className="mt-2 font-mono text-xs leading-relaxed text-[#F4F0E7]">
                {`{\n  "ok": true,\n  "local": 100\n}`}
              </pre>
            </Link>

            {/* Butter Yellow Word Counter */}
            <Link
              to="/tools/word-counter"
              style={{
                transform: `translate3d(${parallax.x * 0.3}px, ${parallax.y * -0.4}px, 0)`,
              }}
              className="studio-shadow group rounded-[14px] border border-ink bg-[#F3CF4D] p-4 text-[#191A1C] no-underline transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between font-mono text-xs font-bold">
                <span>03 · TEXT</span>
                <span>WORDS</span>
              </div>
              <p className="mt-2 font-editorial text-2xl leading-none">
                “Hello, world!”
              </p>
              <p className="mt-1.5 font-mono text-xs font-bold">2 words · 13 chars</p>
            </Link>

            {/* Mint Pomodoro + QR Split */}
            <div className="grid grid-cols-2 gap-3.5">
              <Link
                to="/tools/pomodoro-timer"
                className="studio-shadow group flex flex-col justify-between rounded-[14px] border border-ink bg-[#A9D2BD] p-3.5 text-[#191A1C] no-underline transition-transform duration-150 hover:-translate-y-1"
              >
                <span className="font-mono text-[11px] font-bold">TIMER</span>
                <span className="mt-2 font-mono text-xl font-bold">25:00</span>
              </Link>

              <Link
                to="/tools/qr-generator"
                className="studio-shadow group flex flex-col justify-between rounded-[14px] border border-ink bg-surface p-3.5 text-ink no-underline transition-transform duration-150 hover:-translate-y-1"
              >
                <span className="font-mono text-[11px] font-bold text-muted">QR</span>
                <div className="mt-1 grid w-8 grid-cols-3 gap-0.5 rounded border border-ink bg-white p-1">
                  {[1, 1, 1, 1, 0, 1, 1, 0, 1].map((on, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5"
                      style={{ backgroundColor: on ? "#191A1C" : "transparent" }}
                    />
                  ))}
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
