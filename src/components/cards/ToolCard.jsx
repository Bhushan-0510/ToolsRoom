import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { FavoriteButton } from "../common/FavoriteButton.jsx";
import { ToolPreview } from "./ToolPreview.jsx";

export function ToolCard({
  tool,
  isFavorite = false,
  onToggleFavorite,
  variant = "standard",
  className = "",
}) {
  const cat = categoryById[tool.category];
  const isCompact = variant === "compact";
  const isSpotlight = variant === "spotlight";
  const cardRef = useRef(null);
  const tiltRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === "undefined") return undefined;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !finePointer) return undefined;

    const ensureTilt = () => {
      if (tiltRef.current) return tiltRef.current;
      gsap.set(el, { transformPerspective: 900 });
      tiltRef.current = {
        rotX: gsap.quickTo(el, "rotationX", { duration: 0.35, ease: "power3.out" }),
        rotY: gsap.quickTo(el, "rotationY", { duration: 0.35, ease: "power3.out" }),
      };
      return tiltRef.current;
    };

    const onMove = (e) => {
      const { rotX, rotY } = ensureTilt();
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(nx * (isSpotlight ? 3 : 5.5));
      rotX(-ny * (isSpotlight ? 3 : 5.5));
    };

    const onLeave = () => {
      if (!tiltRef.current) return;
      tiltRef.current.rotX(0);
      tiltRef.current.rotY(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (tiltRef.current) {
        gsap.set(el, { clearProps: "rotationX,rotationY,transformPerspective" });
        tiltRef.current = null;
      }
    };
  }, [isSpotlight]);

  if (isSpotlight) {
    return (
      <article
        ref={cardRef}
        className={`th-card group relative overflow-hidden rounded-[18px] border border-line-strong bg-surface p-6 sm:p-7 ${className}`}
      >
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] border border-ink/15 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2"
                  style={{
                    backgroundColor: cat?.fill || "#DFB33E",
                    color: cat?.textOnFill || "#121514",
                  }}
                >
                  <ToolIcon name={tool.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-line bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-ink">
                  Spotlight · {cat?.name}
                </span>
              </div>

              {onToggleFavorite && (
                <div className="relative z-10">
                  <FavoriteButton
                    active={isFavorite}
                    onToggle={() => onToggleFavorite(tool.id)}
                    toolName={tool.name}
                  />
                </div>
              )}
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              <Link to={tool.route} className="th-card-link text-ink">
                {tool.name}
              </Link>
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {tool.description}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 font-display text-sm font-bold text-ink">
              <span>Launch utility</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <ToolPreview toolId={tool.id} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      className={`th-card group flex flex-col justify-between rounded-[16px] border border-line bg-surface hover:border-line-strong ${
        isCompact ? "p-4" : "p-5"
      } ${className}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-ink/15 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2"
            style={{
              backgroundColor: cat?.fill || "#DFB33E",
              color: cat?.textOnFill || "#121514",
            }}
          >
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </span>

          {onToggleFavorite && (
            <div className="relative z-10">
              <FavoriteButton
                active={isFavorite}
                onToggle={() => onToggleFavorite(tool.id)}
                toolName={tool.name}
              />
            </div>
          )}
        </div>

        <div className="mt-4">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink">
            <Link to={tool.route} className="th-card-link text-ink">
              {tool.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {tool.description}
          </p>
        </div>

        {!isCompact && <ToolPreview toolId={tool.id} />}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wide text-muted">
          <span
            className="h-2 w-2 rounded-full border border-ink/30"
            style={{ backgroundColor: cat?.fill || "#DFB33E" }}
            aria-hidden="true"
          />
          {cat?.name}
        </span>

        <ArrowRight
          className="h-4 w-4 text-ink transition-transform duration-150 group-hover:translate-x-1"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
    </article>
  );
}
