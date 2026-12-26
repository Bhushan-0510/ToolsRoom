import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";

function MiniPreview({ toolId, fill }) {
  if (toolId === "gst-calculator") {
    return (
      <div className="mt-4 rounded-[12px] border-[1.5px] border-ink bg-bg p-3 font-mono text-xs text-ink">
        <div className="flex justify-between">
          <span>Base</span>
          <span>₹1,000.00</span>
        </div>
        <div className="mt-1 flex justify-between text-muted">
          <span>CGST + SGST (18%)</span>
          <span>₹180.00</span>
        </div>
        <div className="mt-2 border-t border-dashed border-line pt-1.5 flex justify-between font-bold">
          <span>Total</span>
          <span>₹1,180.00</span>
        </div>
      </div>
    );
  }
  if (toolId === "json-formatter") {
    return (
      <div className="mt-4 rounded-[12px] border-[1.5px] border-ink bg-[#17161D] p-3 font-mono text-xs text-[#C6F432]">
        {"{ \"ok\": true, \"local\": 100 }"}
      </div>
    );
  }
  return (
    <div className="mt-4 flex items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg p-3">
      <span className="h-3 w-10 rounded-full" style={{ backgroundColor: fill }} />
      <span className="h-3 w-16 rounded-full bg-line" />
    </div>
  );
}

export function FeaturedBento({ tools }) {
  if (!tools || tools.length === 0) return null;
  const [lead, ...rest] = tools.slice(0, 4);

  return (
    <section aria-labelledby="featured-heading" className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id="featured-heading" className="font-display text-2xl font-extrabold sm:text-3xl">
          Featured on the workbench
        </h2>
        <Link to="/tools" className="text-sm font-semibold text-primary hover:underline">
          View all tools
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {lead && (() => {
          const cat = categoryById[lead.category];
          return (
            <Link
              to={lead.route}
              className="workbench-shadow th-card-hover group flex flex-col justify-between rounded-[20px] border-[1.5px] border-ink bg-surface p-6 lg:col-span-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border-[1.5px] border-ink text-[#17161D]"
                    style={{ backgroundColor: cat?.fill }}
                  >
                    <ToolIcon name={lead.icon} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border-[1.5px] border-ink bg-highlight px-3 py-1 font-mono text-xs font-bold text-[#17161D]">
                    {cat?.name}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold group-hover:underline">
                  {lead.name}
                </h3>
                <p className="mt-2 text-base text-muted">{lead.description}</p>
              </div>
              <MiniPreview toolId={lead.id} fill={cat?.fill} />
            </Link>
          );
        })()}

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
          {rest.map((tool) => {
            const cat = categoryById[tool.category];
            return (
              <Link
                key={tool.id}
                to={tool.route}
                className="workbench-shadow th-card-hover group flex items-center gap-4 rounded-[20px] border-[1.5px] border-ink bg-surface p-5"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-ink text-[#17161D]"
                  style={{ backgroundColor: cat?.fill }}
                >
                  <ToolIcon name={tool.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold group-hover:underline">
                    {tool.name}
                  </h3>
                  <p className="truncate text-sm text-muted">{tool.description}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
