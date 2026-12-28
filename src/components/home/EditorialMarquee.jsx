const ITEMS = [
  "CALCULATE",
  "CONVERT",
  "CREATE",
  "CODE",
  "FOCUS",
  "REPEAT",
];

export function EditorialMarquee() {
  return (
    <div
      aria-label="Utility actions"
      className="th-marquee-wrap overflow-hidden border-y border-white/10 bg-[#0D1614] py-3.5 text-[#F1EFEA]"
    >
      <div className="th-marquee-track font-display text-sm font-bold tracking-widest uppercase">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? "true" : undefined}
            className="flex shrink-0 items-center gap-6 px-3"
          >
            {ITEMS.map((word) => (
              <span key={`${dup}-${word}`} className="inline-flex items-center gap-6">
                <span>{word}</span>
                <span className="text-[#3ED6A4]" aria-hidden="true">
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
