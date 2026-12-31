import { useState } from "react";
import {
  BarChart3,
  Braces,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Images,
  MessageSquareText,
  SquareCode,
  ZoomIn,
  type LucideIcon,
} from "lucide-react";
import { codeConcepts } from "@/content/code-concepts";
import type { CodeConcept, Slide, TabKey } from "@/content/code-concepts/types";
import { renderInline } from "@/lib/rich-text";
import { CodeBlock } from "./CodeBlock";
import { PhotoLightbox } from "./PhotoLightbox";

// Same order, icon and colour for every topic.
const TABS: { key: TabKey; label: string; Icon: LucideIcon; color: string }[] = [
  { key: "code", label: "Code", Icon: SquareCode, color: "oklch(0.78 0.13 235)" },
  { key: "output", label: "Output", Icon: BarChart3, color: "oklch(0.8 0.15 155)" },
  { key: "images", label: "Images", Icon: Images, color: "oklch(0.78 0.16 45)" },
  { key: "explain", label: "Explanations", Icon: MessageSquareText, color: "oklch(0.78 0.13 310)" },
];

const arrow =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-foreground transition hover:bg-gold/25 disabled:opacity-25 disabled:hover:bg-gold/10";

/** One tab's slides: pills to jump, a height-capped scrolling stage, previous / next. */
function Deck({ slides, color }: { slides: Slide[]; color: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const slide = slides[index];
  const pictures = slides.filter((s) => s.kind === "image");
  const last = slides.length - 1;

  return (
    <div>
      {slides.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-3">
          {slides.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? "true" : undefined}
              className="shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5"
              style={{
                borderColor: color,
                background: i === index ? color : "transparent",
                color: i === index ? "oklch(0.16 0.02 60)" : undefined,
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <div
        key={slide.label}
        className="max-h-[72dvh] overflow-auto overscroll-contain rounded-2xl ring-1 ring-gold/20 animate-in fade-in slide-in-from-right-4 duration-300"
      >
        {slide.kind === "code" ? (
          <div className="[&>div]:my-0">
            <CodeBlock language={slide.language} code={slide.code} />
          </div>
        ) : (
          // The screenshots have a near-white background, so the frame matches it.
          <button
            type="button"
            onClick={() => setZoom(pictures.indexOf(slide))}
            aria-label={`Enlarge: ${slide.alt}`}
            className="group relative block w-full cursor-zoom-in bg-[#fcfcfc] p-2 sm:p-4"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="mx-auto block h-auto w-full max-w-4xl"
            />
            <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition group-hover:scale-110">
              <ZoomIn className="h-4 w-4" />
            </span>
          </button>
        )}
      </div>

      {slides.length > 1 && (
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            className={arrow}
            aria-label="Previous slide"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${((index + 1) / slides.length) * 100}%`, background: color }}
              />
            </div>
            <div className="mt-1 text-center text-[11px] tabular-nums text-muted-foreground">
              {index + 1} / {slides.length}
            </div>
          </div>
          <button
            type="button"
            className={arrow}
            aria-label="Next slide"
            disabled={index === last}
            onClick={() => setIndex(index + 1)}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      <PhotoLightbox
        photos={pictures.map((s) => ({ id: s.src, dataUrl: s.src, caption: s.label }))}
        index={zoom ?? 0}
        open={zoom !== null}
        onIndexChange={setZoom}
        onClose={() => setZoom(null)}
      />
    </div>
  );
}

function Topic({
  concept,
  number,
  startOpen,
}: {
  concept: CodeConcept;
  number: number;
  startOpen: boolean;
}) {
  const [open, setOpen] = useState(startOpen);
  const tabs = TABS.filter((t) => concept.tabs[t.key].length > 0);
  const [tabKey, setTabKey] = useState<TabKey>(tabs[0].key);
  const tab = tabs.find((t) => t.key === tabKey) ?? tabs[0];

  return (
    <article
      data-edit-scope={`code-concept-${concept.id}`}
      className="glass-strong overflow-hidden rounded-3xl"
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-start gap-4 bg-gradient-to-r from-gold/15 via-ember/10 to-transparent p-4 text-left transition hover:from-gold/25 sm:p-6"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold to-ember font-display text-sm font-bold text-primary-foreground shadow-glow">
          {String(number).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block break-words font-display text-xl font-semibold text-foreground sm:text-2xl">
            {concept.title}
          </span>
          <span className="mt-2 flex flex-wrap gap-1.5">
            {concept.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold/25 px-2.5 py-0.5 text-[11px] text-foreground/75"
              >
                {tag}
              </span>
            ))}
          </span>
        </span>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30">
          <ChevronDown className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      {open && (
        <div className="@container space-y-4 border-t border-gold/15 p-3 sm:p-6">
          <div className="callout-spotlight space-y-2 text-[15px] leading-relaxed">
            {concept.summary.map((line) => (
              <p key={line}>{renderInline(line)}</p>
            ))}
          </div>

          <div role="tablist" className="grid grid-cols-2 gap-2 @2xl:grid-cols-4">
            {tabs.map(({ key, label, Icon, color }) => {
              const active = key === tab.key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTabKey(key)}
                  className="flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
                  style={{
                    borderColor: `color-mix(in oklab, ${color} 45%, transparent)`,
                    background: active ? color : `color-mix(in oklab, ${color} 10%, transparent)`,
                    color: active ? "oklch(0.16 0.02 60)" : undefined,
                  }}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 truncate">{label}</span>
                  <span className="ml-auto text-[11px] tabular-nums opacity-70">
                    {concept.tabs[key].length}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel">
            <Deck key={tab.key} slides={concept.tabs[tab.key]} color={tab.color} />
          </div>
        </div>
      )}
    </article>
  );
}

export function CodeConceptsView() {
  return (
    <div className="mx-auto w-full max-w-[var(--page-max)] px-3 pb-16 pt-6 transition-[max-width] duration-300 sm:px-6 lg:px-8 lg:pt-20">
      <header className="mb-5 flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-gold to-ember text-primary-foreground shadow-glow">
          <Braces className="h-5 w-5" />
        </span>
        <h1 className="min-w-0 break-words font-display text-2xl font-semibold sm:text-3xl">
          Code-Concepts-<span className="gradient-text">Understand</span>
        </h1>
      </header>

      <div className="space-y-4">
        {codeConcepts.map((concept, i) => (
          <Topic key={concept.id} concept={concept} number={i + 1} startOpen={i === 0} />
        ))}
      </div>
    </div>
  );
}
