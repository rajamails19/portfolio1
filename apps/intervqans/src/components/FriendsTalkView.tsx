import { useMemo, useState } from "react";
import { CornerDownRight, MessagesSquare } from "lucide-react";
import { friendsTalk, TALK_TOPICS, type Talk } from "@/content/friends-talk";
import { renderInline } from "@/lib/rich-text";

type Topic = Talk["topic"];
const topicKeys = Object.keys(TALK_TOPICS) as Topic[];

export function FriendsTalkView() {
  const [picked, setPicked] = useState<Topic | "all">("all");
  const visibleTalks = useMemo(
    () => friendsTalk.filter((talk) => picked === "all" || talk.topic === picked),
    [picked],
  );

  return (
    <div className="mx-auto w-full max-w-[var(--page-max)] px-3 pb-20 pt-6 sm:px-6 lg:px-8 lg:pt-16">
      <header className="flex flex-col gap-7 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-gold-ink/80">
            <span className="h-px w-8 bg-gold" />
            the human corner
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-gold/35 bg-gold/10 text-gold shadow-glow">
              <MessagesSquare className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
                Just Friends-<span className="gradient-text">Humans Talk</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-foreground/60 sm:text-base">
                Plain talk between friends, one useful thought at a time.
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-7 pl-[3.25rem] sm:pl-0 sm:text-right">
          <HeaderStat value={friendsTalk.length} label="notes" />
          <HeaderStat value={topicKeys.length} label="topics" />
          <HeaderStat value="∞" label="growing" />
        </div>
      </header>

      <nav aria-label="Filter conversations" className="mt-6 flex flex-wrap gap-2">
        <TopicFilter
          active={picked === "all"}
          color="oklch(0.83 0.14 85)"
          label="All"
          count={friendsTalk.length}
          onClick={() => setPicked("all")}
        />
        {topicKeys.map((topic) => {
          const meta = TALK_TOPICS[topic];
          const count = friendsTalk.filter((talk) => talk.topic === topic).length;
          return (
            <TopicFilter
              key={topic}
              active={picked === topic}
              color={meta.color}
              label={meta.label}
              count={count}
              onClick={() => setPicked(topic)}
            />
          );
        })}
      </nav>

      <div className="mt-9 grid items-start gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:sticky lg:top-6 lg:block">
          <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/40">
            reading order
          </div>
          <div className="mt-4 border-l border-gold/25 pl-4">
            <p className="text-sm leading-6 text-foreground/55">
              Start anywhere. Each note keeps the original thought intact.
            </p>
            <div className="mt-5 space-y-3">
              {visibleTalks.map((talk) => {
                const meta = TALK_TOPICS[talk.topic];
                return (
                  <div key={talk.id} className="flex items-start gap-2 text-xs text-foreground/60">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ background: meta.color }}
                    />
                    <span className="leading-5">{talk.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/40">
                conversation shelf
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                {picked === "all" ? "Follow the thread" : TALK_TOPICS[picked].label}
              </h2>
            </div>
            <span className="rounded-full border border-foreground/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground/45">
              {visibleTalks.length} {visibleTalks.length === 1 ? "note" : "notes"}
            </span>
          </div>

          <ol className="space-y-6 sm:space-y-8">
            {visibleTalks.map((talk) => {
              const index = friendsTalk.findIndex((item) => item.id === talk.id);
              return (
                <TalkCard
                  key={talk.id}
                  talk={talk}
                  index={index + 1}
                  meta={TALK_TOPICS[talk.topic]}
                />
              );
            })}
          </ol>
        </main>
      </div>
    </div>
  );
}

function HeaderStat({ value, label }: { value: number | string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-gold-ink sm:text-3xl">{value}</div>
      <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-foreground/40">
        {label}
      </div>
    </div>
  );
}

function TopicFilter({
  active,
  color,
  count,
  label,
  onClick,
}: {
  active: boolean;
  color: string;
  count: number;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 hover:-translate-y-0.5"
      style={{
        borderColor: active ? color : `color-mix(in oklab, ${color} 28%, transparent)`,
        background: active ? `color-mix(in oklab, ${color} 18%, transparent)` : "transparent",
        boxShadow: active ? `inset 0 -2px 0 ${color}` : undefined,
      }}
    >
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
      <span className="text-[11px] tabular-nums text-foreground/45">{count}</span>
    </button>
  );
}

function TalkCard({
  talk,
  index,
  meta,
}: {
  talk: Talk;
  index: number;
  meta: (typeof TALK_TOPICS)[Topic];
}) {
  const tint = (percent: number) => `color-mix(in oklab, ${meta.color} ${percent}%, transparent)`;
  return (
    <li className="animate-pop-in" style={{ animationDelay: `${index * 70}ms` }}>
      <article
        data-edit-scope={`friends-talk-${talk.id}`}
        className="overflow-hidden rounded-[2rem] border shadow-2xl transition duration-300 hover:-translate-y-0.5 hover:shadow-glow"
        style={{
          borderColor: tint(38),
          background: `linear-gradient(145deg, ${tint(13)}, color-mix(in oklab, var(--card) 94%, ${meta.color} 6%))`,
        }}
      >
        <div className="border-b border-white/10 px-5 pb-5 pt-6 sm:px-8 sm:pb-6 sm:pt-8">
          <div
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: meta.color }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} />
            {meta.label}
            <span className="ml-auto font-mono text-[10px] text-foreground/35">
              {String(index).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            {talk.title}
          </h3>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          {talk.steps.map((step, stepIndex) => (
            <div
              key={step.line}
              className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-4 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-5"
            >
              {stepIndex < talk.steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute bottom-0 left-[1.08rem] top-10 border-l border-dashed sm:left-[1.45rem]"
                  style={{ borderColor: tint(42) }}
                />
              )}
              <div className="relative z-10 pt-1">
                <span
                  aria-hidden
                  className="grid h-10 w-10 place-items-center rounded-2xl border text-xl shadow-lg sm:h-12 sm:w-12 sm:text-2xl"
                  style={{ borderColor: tint(55), background: tint(16) }}
                >
                  {step.icon}
                </span>
              </div>
              <div className="min-w-0 pb-6 last:pb-0 sm:pb-8">
                <div className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-foreground/35">
                  thread {String(stepIndex + 1).padStart(2, "0")}
                </div>
                <p className="break-words text-[16px] font-semibold leading-7 text-foreground sm:text-xl sm:leading-9">
                  {renderInline(step.line)}
                </p>
                {step.more && (
                  <div
                    className="mt-3 space-y-2 border-l-2 border-dashed pl-4 sm:mt-4 sm:space-y-2.5 sm:pl-5"
                    style={{ borderColor: tint(50) }}
                  >
                    {step.more.map((part) => (
                      <div key={part.line} className="flex min-w-0 items-start gap-2.5 sm:gap-3">
                        <span
                          aria-hidden
                          className="grid h-7 w-5 shrink-0 place-items-center sm:h-8"
                        >
                          {part.icon ?? (
                            <CornerDownRight className="h-4 w-4" style={{ color: meta.color }} />
                          )}
                        </span>
                        <p className="min-w-0 break-words text-sm leading-7 text-foreground/75 sm:text-lg sm:leading-8">
                          {renderInline(part.line)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </article>
    </li>
  );
}
