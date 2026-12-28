import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { activeTools, categoryById, toolById } from "../../registry/index.js";
import { detectSmartSuggestion, useSmartPayload } from "../../hooks/useSmartPayload.js";
import { searchTools } from "../../utils/search.js";
import { SegmentedControl } from "../tool-ui/SegmentedControl.jsx";
import { FlowingWaves } from "../common/FlowingWaves.jsx";

gsap.registerPlugin(ScrollTrigger);

const STAGE_TABS = [
  { value: "json", label: "JSON" },
  { value: "gst", label: "GST 18%" },
  { value: "words", label: "Words" },
];

export function HeroWorkbench() {
  const [query, setQuery] = useState("");
  const [suggestion, setSuggestion] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [stageTab, setStageTab] = useState("json");
  const heroTrackRef = useRef(null);
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const navigate = useNavigate();
  const { setSmartPayload } = useSmartPayload();

  // Imperative zero-re-render GSAP setup:
  // Hero entrance runs purely via CSS compositor keyframes at FCP; desktop 3D tilt attaches
  // lazily on first pointermove, and ScrollTrigger scrub binds to sticky heroTrackRef with zero
  // DOM pin-spacer reparenting.
  useEffect(() => {
    if (typeof window === "undefined" || !heroRef.current || !heroTrackRef.current) return undefined;

    let tiltMm = null;
    let scrollMm = null;
    let armed = false;
    let timerId = 0;

    tiltMm = gsap.matchMedia();
    tiltMm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        if (!stageRef.current || !heroRef.current) return;
        let rotX = null;
        let rotY = null;

        const onMove = (e) => {
          if (!stageRef.current || !heroRef.current) return;
          if (!rotX || !rotY) {
            rotX = gsap.quickTo(stageRef.current, "rotationX", {
              duration: 0.45,
              ease: "power3.out",
            });
            rotY = gsap.quickTo(stageRef.current, "rotationY", {
              duration: 0.45,
              ease: "power3.out",
            });
          }
          const rect = heroRef.current.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rotY(nx * 5);
          rotX(-ny * 3.8);
        };
        const onLeave = () => {
          if (rotX) rotX(0);
          if (rotY) rotY(0);
        };

        const el = heroRef.current;
        el.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      }
    );

    const armScrollTriggers = () => {
      if (armed || !heroRef.current || !heroTrackRef.current) return;
      armed = true;
      window.removeEventListener("wheel", armScrollTriggers);
      window.removeEventListener("touchstart", armScrollTriggers);
      window.removeEventListener("scroll", armScrollTriggers);
      window.removeEventListener("th:route-settled", armScrollTriggers);

      scrollMm = gsap.matchMedia();
      scrollMm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroTrackRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: false,
          },
        });

        tl.to(".th-hero-media", { scale: 1.24, yPercent: -15, ease: "none" }, 0)
          .to(".th-hero-waves", { yPercent: -20, opacity: 0.28, ease: "none" }, 0)
          .to(".th-hero-watermark", { y: 110, scale: 1.12, ease: "none" }, 0)
          .to(".th-hero-bg-shape-1", { y: -135, rotation: 26, ease: "none" }, 0)
          .to(".th-hero-bg-shape-2", { y: 120, rotation: -22, ease: "none" }, 0)
          .to(".th-hero-masthead", { y: -10, scale: 0.94, ease: "none" }, 0)
          .to(".th-layer-left", { y: -115, x: -42, rotation: -8, ease: "none" }, 0)
          .to(".th-layer-center", { y: -64, scale: 1.045, ease: "none" }, 0)
          .to(".th-layer-right", { y: -125, x: 42, rotation: 8, ease: "none" }, 0)
          .to(".th-layer-chip-top", { x: 145, y: -88, rotation: 7, ease: "none" }, 0)
          .to(".th-layer-chip-bottom", { y: 65, rotation: 5, ease: "none" }, 0);
      });

      scrollMm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
        tl.to(".th-hero-media", { scale: 1.16, yPercent: -10, ease: "none" }, 0)
          .to(".th-hero-masthead", { y: -32, ease: "none" }, 0)
          .to(".th-layer-center", { y: -56, ease: "none" }, 0);
      });
    };

    const motionWrap = heroRef.current.closest("#main-content")?.firstElementChild;
    const inRouteSlide = motionWrap && window.getComputedStyle(motionWrap).transform !== "none";

    if (inRouteSlide) {
      window.addEventListener("th:route-settled", armScrollTriggers, { once: true });
      timerId = window.setTimeout(armScrollTriggers, 680);
    } else if (window.scrollY > 4) {
      armScrollTriggers();
    } else {
      window.addEventListener("wheel", armScrollTriggers, { passive: true, once: true });
      window.addEventListener("touchstart", armScrollTriggers, { passive: true, once: true });
      window.addEventListener("scroll", armScrollTriggers, { passive: true, once: true });
      timerId = window.setTimeout(armScrollTriggers, 1200);
    }

    return () => {
      armed = true;
      window.clearTimeout(timerId);
      window.removeEventListener("wheel", armScrollTriggers);
      window.removeEventListener("touchstart", armScrollTriggers);
      window.removeEventListener("scroll", armScrollTriggers);
      window.removeEventListener("th:route-settled", armScrollTriggers);
      if (scrollMm) scrollMm.revert();
      if (tiltMm) tiltMm.revert();
    };
  }, []);

  const liveMatches = useMemo(() => {
    if (!query.trim() || suggestion) return [];
    return searchTools(activeTools, query).slice(0, 5);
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

  const stageTargetRoute =
    stageTab === "json"
      ? "/tools/json-formatter"
      : stageTab === "gst"
        ? "/tools/gst-calculator"
        : "/tools/word-counter";

  return (
    <div ref={heroTrackRef} className="relative bg-bg lg:min-h-[190svh]">
      <section
        ref={heroRef}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className="relative isolate overflow-hidden bg-bg pb-12 pt-8 sm:pb-16 sm:pt-10 lg:sticky lg:top-0 lg:min-h-[calc(100svh-4rem)] lg:pb-16 lg:pt-10"
      >
        {/* Layer 0A: Local Unsplash Liquid Mineral Photography (Bia W. A.) */}
        <div
          aria-hidden="true"
          className="th-hero-media pointer-events-none absolute -inset-8 z-0 origin-center"
        >
          <picture>
            <source srcSet="/media/hero-mineral-wave.webp" type="image/webp" />
            <img
              src="/media/hero-mineral-wave.jpg"
              alt=""
              width={1280}
              height={800}
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover object-center opacity-55 dark:opacity-38"
            />
          </picture>
          {/* Theme-aware atmospheric scrim guaranteeing AAA legibility without fullscreen blur overhead */}
          <div className="absolute inset-0 bg-[#F6F4EE]/78 dark:bg-[#0A0E0D]/76" />
        </div>

        {/* Layer 0B: Interactive React Bits-inspired Flowing Waves (Desktop only; static fallback mobile/reduced-motion) */}
        <div
          aria-hidden="true"
          className="th-hero-waves pointer-events-none absolute inset-0 z-0 hidden md:block"
        >
          <FlowingWaves />
        </div>

        {/* Bottom Edge Dissolve into Marquee */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-t from-bg via-bg/65 to-transparent"
        />

        {/* Layer 0C: Architectural Watermark */}
        <div
          aria-hidden="true"
          className="th-hero-watermark pointer-events-none absolute inset-x-0 top-8 z-0 flex select-none justify-center overflow-hidden opacity-[0.045]"
        >
          <span className="font-display text-[8rem] font-bold tracking-tighter text-ink sm:text-[12rem]">
            TOOLSROOM
          </span>
        </div>

        {/* Layer 0D: Sculptural Geometry Accents */}
        <div
          aria-hidden="true"
          className="th-hero-bg-shape-1 pointer-events-none absolute -left-16 top-16 z-0 h-64 w-64 rounded-full border-2 border-dashed border-primary/25"
        />
        <div
          aria-hidden="true"
          className="th-hero-bg-shape-2 pointer-events-none absolute -right-12 bottom-16 z-0 h-48 w-48 rotate-12 rounded-[28px] border-2 border-copper/25"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          {/* Top Centered Editorial Masthead + Command Dock */}
          <div className="th-hero-masthead mx-auto max-w-3xl text-center">
            <div style={{ "--stagger": 0 }} className="th-hero-stagger inline-flex items-center gap-2 rounded-full border border-line-strong bg-accent-soft px-3.5 py-1 font-mono text-[11px] font-semibold text-primary sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>LOCAL WORKBENCH · 10 UTILITIES</span>
            </div>

            <h1
              className="th-hero-stagger mt-4 font-display font-bold leading-[0.98] tracking-tight text-ink"
              style={{ fontSize: "clamp(2.5rem, 5.8vw, 4.75rem)", "--stagger": 1 }}
            >
              Small tools.{" "}
              <span className="font-editorial font-normal text-primary">Big time</span> saved.
            </h1>

            <p
              style={{ "--stagger": 2 }}
              className="th-hero-stagger mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Instant calculators, JSON formatters, text counters, and everyday utilities running privately right inside your browser.
            </p>

            {/* Command & Smart-Drop Dock */}
            <m.form
              onSubmit={handleSearchSubmit}
              animate={dragging ? { scaleX: 1.02, scaleY: 0.98 } : { scaleX: 1, scaleY: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              style={{ "--stagger": 3 }}
              className={`th-hero-stagger studio-shadow mx-auto mt-6 flex max-w-2xl flex-col gap-2 rounded-[16px] border border-line-strong bg-surface/98 p-1.5 sm:flex-row sm:items-center ${dragging ? "ring-2 ring-primary" : ""
                }`}
            >
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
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
                      : "Search tools or paste JSON, text, or numbers…"
                  }
                  className="min-h-[44px] w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none sm:text-base"
                />
              </div>
              <button
                type="submit"
                className="th-btn inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[11px] bg-primary px-5 py-2 font-display text-sm font-bold text-[#FBFAF6] hover:opacity-90 dark:text-[#0A0E0D]"
              >
                <span>Find tool</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </m.form>

            {/* Quick-launch chips */}
            <div style={{ "--stagger": 4 }} className="th-hero-stagger mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="font-mono text-muted">Quick launch:</span>
              {[
                { label: "GST 18%", to: "/tools/gst-calculator", color: "#D9623B" },
                { label: "JSON Pretty", to: "/tools/json-formatter", color: "#0E6251" },
                { label: "Word Count", to: "/tools/word-counter", color: "#DFB33E" },
                { label: "25:00 Timer", to: "/tools/pomodoro-timer", color: "#7DB89E" },
              ].map((chip) => (
                <Link
                  key={chip.to}
                  to={chip.to}
                  className="th-btn inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1 font-medium text-ink no-underline hover:border-primary/60"
                >
                  <span
                    className="h-2 w-2 rounded-full border border-line-strong"
                    style={{ backgroundColor: chip.color }}
                    aria-hidden="true"
                  />
                  {chip.label}
                </Link>
              ))}
            </div>

            <AnimatePresence>
              {suggestion && (
                <m.div
                  initial={{ opacity: 0, y: -4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 flex justify-center"
                >
                  <button
                    type="button"
                    onClick={handleApplySuggestion}
                    className="th-btn studio-shadow inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-primary/40 bg-mint px-4 py-1.5 text-sm font-bold text-[#121514]"
                  >
                    <Sparkles className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>{suggestion.label}</span>
                  </button>
                </m.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {liveMatches.length > 0 && (
                <m.div
                  initial={{ opacity: 0, scale: 0.96, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "top center" }}
                  className="studio-shadow mx-auto mt-2 max-w-2xl rounded-[12px] border border-line-strong bg-surface p-1.5 text-left"
                >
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
                                className="h-2.5 w-2.5 rounded-full border border-line-strong"
                                style={{ backgroundColor: cat?.fill }}
                                aria-hidden="true"
                              />
                              <span className="font-semibold">{tool.name}</span>
                              <span className="hidden text-xs text-muted sm:inline">
                                — {tool.description}
                              </span>
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </m.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Panoramic Multi-Depth Interactive Showcase Stage */}
          <div className="relative mt-9 lg:mt-10" style={{ perspective: "1200px" }}>
            <div
              ref={stageRef}
              className="grid items-center gap-4 md:grid-cols-12"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Left Tilted Burnt-Copper GST Card (Depth Layer A) */}
              <Link
                to="/tools/gst-calculator"
                style={{ "--stagger": 0 }}
                className="th-stage-layer th-layer-left studio-shadow group rounded-[18px] border border-ink/20 bg-coral p-5 text-[#121514] no-underline md:col-span-3 md:-rotate-2"
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span>01 · GST</span>
                  <span className="rounded bg-[#FBFAF6]/90 px-1.5 py-0.5 text-[10px]">18%</span>
                </div>
                <p className="mt-3 font-display text-3xl font-bold tabular-nums">₹1,180.00</p>
                <div className="mt-3 space-y-1 border-t border-[#121514]/20 pt-2 font-mono text-[11px] font-medium">
                  <div className="flex justify-between">
                    <span>CGST (9%)</span>
                    <span>₹90.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SGST (9%)</span>
                    <span>₹90.00</span>
                  </div>
                </div>
              </Link>

              {/* Center Elevated Deep-Spruce Interactive Workbench Window (Depth Layer B - Front) */}
              <div style={{ "--stagger": 1 }} className="th-stage-layer th-layer-center relative md:col-span-6">
                {/* Floating Seafoam Timer Chip (Depth Layer C) */}
                <Link
                  to="/tools/pomodoro-timer"
                  className="th-layer-chip-top studio-shadow absolute -right-2 -top-5 z-20 hidden items-center gap-2.5 rounded-[12px] border border-ink/20 bg-mint px-3.5 py-2 text-[#252722] no-underline sm:inline-flex"
                >
                  <span className="h-2 w-2 rounded-full bg-[#252722]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold">FOCUS</span>
                  <span className="font-mono text-sm font-bold tabular-nums">25:00</span>
                </Link>

                {/* Floating QR Matrix Chip (Depth Layer D) */}
                <Link
                  to="/tools/qr-generator"
                  className="th-layer-chip-bottom studio-shadow absolute -bottom-4 -left-3 z-20 hidden items-center gap-2.5 rounded-[12px] border border-line-strong bg-surface px-3 py-2 text-ink no-underline sm:inline-flex"
                >
                  <div className="grid w-6 grid-cols-3 gap-0.5 rounded border border-ink/30 bg-[#FBFAF6] p-0.5">
                    {[1, 1, 1, 1, 0, 1, 1, 0, 1].map((on, i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5"
                        style={{ backgroundColor: on ? "#252722" : "transparent" }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-bold">QR SVG</span>
                </Link>

                <div className="studio-shadow overflow-hidden rounded-[18px] border border-white/12 bg-[#0D1614] text-[#F1EFEA]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#D9623B]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#DFB33E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#3ED6A4]" />
                      <span className="ml-2 font-mono text-xs text-[#9AA39E]">
                        workbench.local
                      </span>
                    </div>

                    <SegmentedControl
                      label="Preview tool"
                      options={STAGE_TABS}
                      value={stageTab}
                      onChange={setStageTab}
                      tone="dark"
                    />
                  </div>

                  <div className="p-5">
                    <AnimatePresence mode="wait" initial={false}>
                      {stageTab === "json" ? (
                        <m.div
                          key="json"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="flex items-center justify-between font-mono text-xs text-[#3ED6A4]">
                            <span>JSON Formatter · Strict parser</span>
                            <span>0 errors</span>
                          </div>
                          <pre className="mt-3 overflow-x-auto rounded-[10px] border border-white/10 bg-[#08100E] p-3.5 font-mono text-xs leading-relaxed text-[#F1EFEA]">
                            {`{\n  "product": "ToolsRoom",\n  "networkRequests": 0,\n  "toolsActive": 10,\n  "status": "ready"\n}`}
                          </pre>
                        </m.div>
                      ) : stageTab === "gst" ? (
                        <m.div
                          key="gst"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="space-y-3"
                        >
                          <div className="flex items-center justify-between font-mono text-xs text-[#E87A52]">
                            <span>GST Calculator · Exclusive 18%</span>
                            <span>INR</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                            <div className="rounded-[8px] border border-white/10 bg-[#08100E] p-3">
                              <span className="block text-[#9AA39E]">Base</span>
                              <span className="mt-1 block text-base font-bold">₹1,000</span>
                            </div>
                            <div className="rounded-[8px] border border-white/10 bg-[#08100E] p-3">
                              <span className="block text-[#9AA39E]">Tax</span>
                              <span className="mt-1 block text-base font-bold text-[#E87A52]">₹180</span>
                            </div>
                            <div className="rounded-[8px] border border-[#3ED6A4]/50 bg-[#3ED6A4] p-3 text-[#0A0E0D]">
                              <span className="block font-semibold">Total</span>
                              <span className="mt-1 block text-base font-bold">₹1,180</span>
                            </div>
                          </div>
                        </m.div>
                      ) : (
                        <m.div
                          key="words"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="space-y-3"
                        >
                          <div className="flex items-center justify-between font-mono text-xs text-[#DFB33E]">
                            <span>Word Counter · Live stats</span>
                            <span>Reading time</span>
                          </div>
                          <div className="rounded-[10px] border border-white/10 bg-[#08100E] p-3.5">
                            <p className="font-editorial text-2xl text-[#F1EFEA]">
                              “Crafted for everyday speed.”
                            </p>
                            <p className="mt-2 font-mono text-xs text-[#9AA39E]">
                              4 words · 27 characters · 1 sentence · &lt;1 min read
                            </p>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-mono text-xs text-[#9AA39E]">
                        Runs 100% locally in memory
                      </span>
                      <Link
                        to={stageTargetRoute}
                        className="th-btn inline-flex items-center gap-1.5 rounded-[8px] bg-[#3ED6A4] px-3 py-1.5 font-display text-xs font-bold text-[#0A0E0D] no-underline hover:opacity-90"
                      >
                        <span>Open tool</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Tilted Ochre Brass Card (Depth Layer E) */}
              <Link
                to="/tools/word-counter"
                style={{ "--stagger": 2 }}
                className="th-stage-layer th-layer-right studio-shadow group rounded-[18px] border border-ink/20 bg-butter p-5 text-[#252722] no-underline md:col-span-3 md:rotate-2"
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span>03 · TEXT</span>
                  <span className="rounded bg-[#252722] px-1.5 py-0.5 text-[10px] text-[#FBFAF6]">
                    LIVE
                  </span>
                </div>
                <p className="mt-3 font-editorial text-3xl leading-none">
                  “Hello, world!”
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#252722]/20 pt-2 font-mono text-[11px] font-bold">
                  <span>2 words</span>
                  <span>13 chars</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
