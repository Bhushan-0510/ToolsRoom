import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { FavoriteButton } from "../common/FavoriteButton.jsx";
import { ToolDemo } from "./ToolDemo.jsx";

export function ToolCard({
  tool,
  isFavorite = false,
  onToggleFavorite,
  darkStation = false,
  className = "",
}) {
  const cat = categoryById[tool.category];
  const cardRef = useRef(null);
  const [active, setActive] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 50, ty: 50 });
  const [pressed, setPressed] = useState(false);

  // On touch devices, play demo once when card enters viewport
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
    const ry = (x - 0.5) * 12; // max 6 deg
    const rx = (0.5 - y) * 12;
    setTilt({
      rx: Math.max(-6, Math.min(6, rx)),
      ry: Math.max(-6, Math.min(6, ry)),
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
        "--card-fill": cat?.fill || "#FFB800",
        "--flood-x": `${tilt.tx}%`,
        "--flood-y": `${tilt.ty}%`,
        transform: transformStyle,
      }}
      className={`th-card-surface group relative flex flex-col justify-between overflow-hidden rounded-[20px] border-[1.5px] p-5 ${
        darkStation
          ? "border-[#312D66] bg-[#1B1845] text-[#F4F3FF]"
          : "border-line bg-surface text-ink"
      } ${className}`}
    >
      <div className="relative z-10 flex items-start justify-between gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-ink text-[#14123A]"
          style={{ backgroundColor: cat?.fill || "#FFB800" }}
        >
          <ToolIcon name={tool.icon} className="h-5 w-5" />
        </span>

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
        <h3 className="font-display text-xl font-extrabold leading-snug tracking-tight group-hover:underline">
          {tool.action}
        </h3>
        <p className={`mt-1 text-xs font-semibold ${darkStation ? "text-[#B6B3DC]" : "text-muted"}`}>
          {tool.name} · <span className="font-normal">{tool.example}</span>
        </p>

        <ToolDemo
          toolId={tool.id}
          active={active}
          fill={cat?.fill || "#FFB800"}
          darkStation={darkStation}
        />
      </Link>
    </article>
  );
}
