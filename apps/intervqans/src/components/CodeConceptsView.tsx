import { useState } from "react";
import {
  BarChart3,
  Braces,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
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
import { StepList } from "./StepList";

// Same order, icon and colour for every topic.
const TABS: { key: TabKey; label: string; Icon: LucideIcon; color: string }[] = [
  { key: "code", label: "Code", Icon: SquareCode, color: "oklch(0.78 0.13 235)" },
  { key: "output", label: "Output", Icon: BarChart3, color: "oklch(0.8 0.15 155)" },
  { key: "images", label: "Images", Icon: Images, color: "oklch(0.78 0.16 45)" },
  { key: "explain", label: "Explanations", Icon: MessageSquareText, color: "oklch(0.78 0.13 310)" },
];

const INK = "oklch(0.16 0.02 60)";

const arrow =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-foreground transition hover:bg-gold/25 disabled:opacity-25 disabled:hover:bg-gold/10";

/** One tab's slides: pills to jump, previous / next; code and pictures scroll in a capped box. */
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
        className={`rounded-2xl ring-1 ring-gold/20 animate-in fade-in slide-in-from-right-4 duration-300 ${
          // Text is read top to bottom with the page, so it gets no inner scroll box.
          slide.kind === "steps" ? "p-2 sm:p-4" : "max-h-[72dvh] overflow-auto overscroll-contain"
        }`}
      >
        {slide.kind === "steps" ? (
          <StepList steps={slide.steps} color={color} />
        ) : slide.kind === "code" ? (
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
  const [tabKey, setTabKey] = useState<TabKey>("code");
  const [exampleId, setExampleId] = useState(concept.examples[0].id);
  const count = concept.examples.length;
  const example = concept.examples.find((e) => e.id === exampleId) ?? concept.examples[0];
  const ownersOf = (key: TabKey) => concept.examples.filter((e) => e.tabs[key]?.length);
  const tabs = TABS.filter((t) => ownersOf(t.key).length);
  const tab =
    tabs.find((t) => t.key === tabKey && example.tabs[t.key]?.length) ??
    tabs.find((t) => example.tabs[t.key]?.length) ??
    tabs[0];

  // A tab keeps the current example if it has something there, else takes the first that does.
  const pick = (key: TabKey, id?: string) => {
    const owners = ownersOf(key);
    setTabKey(key);
    setExampleId(id ?? (owners.find((e) => e.id === example.id) ?? owners[0]).id);
  };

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
            <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-primary-foreground">
              {count} {count === 1 ? "example" : "examples"}
            </span>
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
        <div
          data-edit-scope={`code-concept-${concept.id}-${example.id}`}
          className="@container space-y-4 border-t border-gold/15 p-3 sm:p-6"
        >
          <div className="callout-spotlight space-y-2 text-[15px] leading-relaxed">
            {example.summary.map((line) => (
              <p key={line}>{renderInline(line)}</p>
            ))}
          </div>

          {/* Two per row, then one row on wide screens; a lone last tab stretches. */}
          <div className="grid grid-cols-2 gap-2 @4xl:grid-flow-col @4xl:auto-cols-fr @4xl:grid-cols-none [&>*:last-child:nth-child(odd)]:col-span-2 @4xl:[&>*:last-child:nth-child(odd)]:col-span-1">
            {tabs.map(({ key, label, Icon, color }) => {
              const active = key === tab.key;
              const owners = ownersOf(key);
              const shown = owners.find((e) => e.id === example.id) ?? owners[0];
              return (
                <div
                  key={key}
                  className="relative flex flex-wrap items-center gap-x-1.5 gap-y-1.5 rounded-2xl border px-2.5 py-2 text-[13px] font-semibold transition hover:-translate-y-0.5 sm:gap-x-2 sm:px-3 sm:text-sm"
                  style={{
                    borderColor: `color-mix(in oklab, ${color} 45%, transparent)`,
                    background: active ? color : `color-mix(in oklab, ${color} 10%, transparent)`,
                    color: active ? INK : undefined,
                  }}
                >
                  {/* Its ::after covers the whole tab, so a tap anywhere else opens it. */}
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => pick(key)}
                    className="flex min-w-0 items-center gap-1.5 py-0.5 after:absolute after:inset-0 after:rounded-2xl sm:gap-2"
                  >
                    <Icon className="hidden h-4 w-4 shrink-0 @[19rem]:block" />
                    <span className="min-w-0 truncate">{label}</span>
                  </button>
                  <span className="order-last flex basis-full flex-wrap gap-1.5 @xl:order-none @xl:basis-auto">
                    {owners.map((e) => {
                      const number = concept.examples.indexOf(e) + 1;
                      const on = active && e.id === example.id;
                      const name = [e.context, e.name, e.source].filter(Boolean).join(" \u00b7 ");
                      return (
                        <button
                          key={e.id}
                          type="button"
                          title={name}
                          aria-label={`${label}, example ${number}: ${name}`}
                          aria-pressed={on}
                          onClick={() => pick(key, e.id)}
                          className="relative rounded-lg border px-2.5 py-1 text-xs font-bold transition hover:scale-110"
                          style={{
                            borderColor: active
                              ? `color-mix(in oklab, ${INK} 45%, transparent)`
                              : `color-mix(in oklab, ${color} 60%, transparent)`,
                            background: on ? INK : undefined,
                            color: on ? color : undefined,
                          }}
                        >
                          Ex{number}
                        </button>
                      );
                    })}
                  </span>
                  <span className="ml-auto text-[11px] tabular-nums opacity-70">
                    {shown.tabs[key]?.length}
                  </span>
                </div>
              );
            })}
          </div>

          <Deck
            key={`${example.id}-${tab.key}`}
            slides={example.tabs[tab.key] ?? []}
            color={tab.color}
          />

          {example.notebook && (
            <a
              href={example.notebook}
              download
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-gold/25"
            >
              <Download className="h-4 w-4" />
              Download notebook (.ipynb)
            </a>
          )}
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
          <Topic
            key={concept.id}
            concept={concept}
            number={i + 1}
            // With several topics they start closed, so the whole list is in view.
            startOpen={codeConcepts.length === 1}
          />
        ))}
      </div>
    </div>
  );
}
