import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { FavoriteButton } from "../common/FavoriteButton.jsx";
import { ToolDemo } from "./ToolDemo.jsx";

export function ToolCard({
  tool,
  isFavorite = false,
  onToggleFavorite,
  darkStation = false,
  featured = false,
  className = "",
}) {
  const cat = categoryById[tool.category];
  const cardRef = useRef(null);
  const [active, setActive] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 50, ty: 50 });
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const isTouch = window.matchMedia?.("(hover: none)").matches;
    if (!isTouch || !cardRef.current || typeof IntersectionObserver === "undefined") {
      return undefined;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          setTimeout(() => setActive(false), 2600);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 10;
    const rx = (0.5 - y) * 10;
    setTilt({
      rx: Math.max(-5, Math.min(5, rx)),
      ry: Math.max(-5, Math.min(5, ry)),
      tx: Math.round(x * 100),
      ty: Math.round(y * 100),
    });
  };

  const resetPointer = () => {
    setActive(false);
    setPressed(false);
    setTilt({ rx: 0, ry: 0, tx: 50, ty: 50 });
  };

  const transformStyle = active
    ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${pressed ? 0 : -4}px)`
    : "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";

  return (
    <article
      ref={cardRef}
      onPointerEnter={() => setActive(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={resetPointer}
      style={{
        "--card-fill": cat?.fill || "#C8FF2E",
        "--flood-x": `${tilt.tx}%`,
        "--flood-y": `${tilt.ty}%`,
        transform: transformStyle,
      }}
      className={`th-card-surface studio-shadow group relative flex flex-col justify-between overflow-hidden rounded-[20px] border p-5 ${
        darkStation
          ? "border-[#2C2C3A] bg-[#16161E] text-[#FAF8F3] hover:border-[#8B5CF6]"
          : "border-line bg-surface text-ink hover:border-ink"
      } ${featured ? "sm:p-6" : ""} ${className}`}
    >
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-ink transition-transform duration-200 group-hover:scale-105"
            style={{
              backgroundColor: cat?.fill || "#C8FF2E",
              color: cat?.textOnFill || "#111115",
            }}
          >
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
              darkStation
                ? "border-[#2C2C3A] bg-[#1F1F2B] text-[#DDD6FE]"
                : "border-line bg-surface-2 text-muted"
            }`}
          >
            {cat?.name}
          </span>
        </div>

        {onToggleFavorite && (
          <div className="relative z-20">
            <FavoriteButton
              active={isFavorite}
              onToggle={() => onToggleFavorite(tool.id)}
              toolName={tool.action || tool.name}
            />
          </div>
        )}
      </div>

      <Link
        to={tool.route}
        viewTransition
        className="relative z-10 mt-4 block focus:outline-none after:absolute after:inset-0 after:rounded-[20px]"
      >
        <div className="flex items-start justify-between gap-2">
          <h3
            className={`font-display font-extrabold leading-snug tracking-tight group-hover:underline ${
              featured ? "text-2xl" : "text-xl"
            }`}
          >
            {tool.action}
          </h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </div>
        <p className={`mt-1 text-xs font-semibold ${darkStation ? "text-[#A6A3B8]" : "text-muted"}`}>
          {tool.name} · <span className="font-normal">{tool.example}</span>
        </p>

        <ToolDemo
          toolId={tool.id}
          active={active}
          fill={cat?.fill || "#C8FF2E"}
          textOnFill={cat?.textOnFill || "#111115"}
          darkStation={darkStation}
        />
      </Link>
    </article>
  );
}
