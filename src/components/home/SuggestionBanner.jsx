import { useRef } from "react";
import { ArrowUpRight, Lightbulb, Sparkles, Wrench } from "lucide-react";
import { m } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../../utils/whatsapp.js";
import { useDeferredGSAP } from "../../hooks/useDeferredGSAP.js";

gsap.registerPlugin(ScrollTrigger);

function WhatsAppIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.46L3 20.5l1.59-5.16A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.4 9.1c.2-.45.42-.46.63-.47h.54c.18 0 .45.06.68.58l.46 1.07c.1.23.06.42-.07.6l-.36.44c-.12.14-.24.3-.1.54.34.62.94 1.37 1.66 1.94.79.62 1.44.84 1.85 1 .24.08.39.04.53-.1l.48-.58c.18-.2.36-.17.59-.08l1.22.58c.24.11.4.25.43.44.04.24-.08.92-.43 1.34-.38.46-1 .73-1.7.72-.94-.02-2.25-.45-3.85-1.7-1.6-1.26-2.66-2.82-2.98-3.47-.44-.88-.52-1.76-.22-2.4.12-.27.25-.47.3-.47Z" />
    </svg>
  );
}

export function SuggestionBanner() {
  const sectionRef = useRef(null);

  const suggestToolHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.suggestTool);
  const shareFeedbackHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.shareFeedback);

  useDeferredGSAP(
    sectionRef,
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Coordinated entrance choreography on scroll (reverses cleanly when scrolling back up)
        const entranceTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            end: "bottom 10%",
            toggleActions: "play none none reverse",
          },
        });

        entranceTl
          .from(".th-suggest-kicker", {
            y: 18,
            duration: 0.42,
            ease: "power3.out",
            clearProps: "transform",
          })
          .from(
            ".th-suggest-heading",
            {
              clipPath: "inset(0 0 100% 0)",
              y: 28,
              duration: 0.56,
              ease: "power3.out",
              clearProps: "transform,clipPath",
            },
            "-=0.28"
          )
          .from(
            ".th-suggest-copy",
            {
              y: 22,
              duration: 0.48,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.35"
          )
          .from(
            ".th-suggest-cta",
            {
              y: 24,
              scale: 0.93,
              duration: 0.54,
              stagger: 0.09,
              ease: "back.out(1.45)",
              clearProps: "transform",
            },
            "-=0.28"
          );

        if (sectionRef.current) {
          const rect = sectionRef.current.getBoundingClientRect();
          if (rect.bottom < window.innerHeight * 0.1) {
            entranceTl.progress(1);
          } else if (rect.top <= window.innerHeight * 0.94) {
            entranceTl.play();
          }
        }

        // Multi-speed ScrollTrigger scrub parallax on decorative blueprint cluster
        gsap.fromTo(
          ".th-suggest-orb-a",
          { y: -34, x: -16, scale: 0.95 },
          {
            y: 44,
            x: 18,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          ".th-suggest-card-back",
          { y: 56, rotation: -6 },
          {
            y: -48,
            rotation: 2,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          ".th-suggest-card-front",
          { y: 78, rotation: 4 },
          {
            y: -66,
            rotation: -2,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { rootMargin: "320px 0px" }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="suggest-heading"
      className="mx-auto max-w-[1200px] px-4 pb-12 pt-10 sm:px-6 sm:pb-16"
    >
      <div className="studio-shadow relative overflow-hidden rounded-[22px] border border-line-strong bg-surface">
        {/* Background drafting dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--th-line-strong) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Subtle multi-layer ambient mineral aura (pure CSS radial gradient, no filter blur cost) */}
        <div
          aria-hidden="true"
          className="th-suggest-orb-a pointer-events-none -right-12 -top-12 absolute h-80 w-80 rounded-full opacity-55 dark:opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(14,98,81,0.18) 0%, rgba(223,179,62,0.10) 42%, transparent 70%)",
          }}
        />

        <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-8 lg:p-12">
          {/* Left Copy & WhatsApp CTAs */}
          <div className="lg:col-span-7">
            <div className="th-suggest-kicker inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-muted px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              <Lightbulb className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Open Workshop · Direct Line</span>
            </div>

            <h2
              id="suggest-heading"
              className="th-suggest-heading mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.05]"
            >
              Something{" "}
              <span className="font-editorial font-normal italic text-primary">
                Missing?
              </span>
            </h2>

            <p className="th-suggest-copy mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              Have an idea for a tool that would make your work easier? Found something we could improve? Tell me about it. Your suggestions can help make ToolsRoom better.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <m.a
                href={suggestToolHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2.5, scale: 1.015 }}
                whileTap={{ y: 1, scale: 0.975 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                aria-label="Suggest a Tool via WhatsApp (opens in new tab)"
                className="th-suggest-cta group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[12px] border border-primary/40 bg-primary px-5 py-3 font-display text-sm font-bold text-[#FBFAF6] no-underline shadow-[0_6px_18px_rgba(14,98,81,0.22)] transition-colors hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:text-[#0A0E0D] dark:shadow-[0_6px_18px_rgba(62,214,164,0.22)]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110" />
                <span>Suggest a Tool</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </m.a>

              <m.a
                href={shareFeedbackHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2.5, scale: 1.015 }}
                whileTap={{ y: 1, scale: 0.975 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                aria-label="Share Feedback via WhatsApp (opens in new tab)"
                className="th-suggest-cta group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[12px] border border-line-strong bg-surface-muted px-5 py-3 font-display text-sm font-bold text-ink no-underline transition-colors hover:border-primary/60 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-primary transition-transform duration-300 ease-out group-hover:rotate-6 group-hover:scale-110" />
                <span>Share Feedback</span>
              </m.a>
            </div>
          </div>

          {/* Right Decorative Layered Request Blueprint (Parallax Depth) */}
          <div
            aria-hidden="true"
            className="relative mx-auto flex w-full max-w-sm flex-col gap-3 py-4 lg:col-span-5 lg:max-w-none lg:py-6"
          >
            {/* Layer 1: Warm Ochre Request Blueprint Card */}
            <div className="th-suggest-card-back ml-auto w-[88%] rounded-[16px] border border-ink/20 bg-butter p-4 text-[#252722] shadow-md sm:p-5">
              <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Wrench className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Tool Request Draft
                </span>
                <span className="rounded bg-[#252722] px-1.5 py-0.5 text-[10px] text-[#FBFAF6]">
                  IDEA
                </span>
              </div>
              <p className="mt-2.5 font-display text-base font-bold leading-snug">
                “Add your daily utility idea to the workbench.”
              </p>
              <div className="mt-3 flex items-center gap-2 font-mono text-[11px] font-medium opacity-80">
                <span>Requests</span>
                <span>·</span>
                <span>Bug reports</span>
                <span>·</span>
                <span>Improvements</span>
              </div>
            </div>

            {/* Layer 2: Foreground Dark Spruce Direct Dispatch Card */}
            <div className="th-suggest-card-front studio-shadow mr-auto w-[92%] rounded-[16px] border border-white/12 bg-[#0D1614] p-4 text-[#F1EFEA] sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#3ED6A4]">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                  wa.me · direct dispatch
                </span>
                <span className="text-[#9AA39E]">Prefilled</span>
              </div>
              <div className="mt-3 space-y-1.5 font-mono text-xs leading-relaxed text-[#D4DCD7]">
                <p>
                  <span className="text-[#3ED6A4]">tool_name:</span> quick utility idea
                </p>
                <p>
                  <span className="text-[#3ED6A4]">goal:</span> zero friction workflow
                </p>
                <p>
                  <span className="text-[#E87A52]">channel:</span> WhatsApp click-to-chat
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
