import { CornerDownRight } from "lucide-react";
import type { Step } from "@/content/steps";
import { renderInline } from "@/lib/rich-text";

/** One tinted row per step; the rest of its sentence sits indented under it. */
export function StepList({ steps, color }: { steps: Step[]; color: string }) {
  const tint = (percent: number) => `color-mix(in oklab, ${color} ${percent}%, transparent)`;

  return (
    <div className="space-y-2.5 [&_mark]:box-decoration-clone">
      {steps.map((step) => (
        <div key={step.line} className="rounded-2xl p-2.5 sm:p-4" style={{ background: tint(9) }}>
          <div className="flex items-start gap-2.5 sm:gap-4">
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-base sm:h-11 sm:w-11 sm:text-xl"
              style={{ background: tint(28) }}
            >
              {step.icon}
            </span>
            <p className="min-w-0 flex-1 break-words pt-0.5 text-base font-semibold leading-7 text-foreground sm:pt-1 sm:text-xl sm:leading-9">
              {renderInline(step.line)}
            </p>
          </div>
          {step.more && (
            <div
              className="ml-4 mt-2 space-y-2 border-l-2 border-dashed pl-2.5 sm:ml-[3.75rem] sm:pl-6"
              style={{ borderColor: tint(55) }}
            >
              {step.more.map((part) => (
                <div key={part.line} className="flex items-start gap-1.5 sm:gap-3">
                  <span aria-hidden className="grid h-7 w-5 shrink-0 place-items-center sm:h-8">
                    {part.icon ?? <CornerDownRight className="h-4 w-4" style={{ color }} />}
                  </span>
                  <p className="min-w-0 flex-1 break-words text-[15px] leading-7 text-foreground/85 sm:text-lg sm:leading-8">
                    {renderInline(part.line)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
