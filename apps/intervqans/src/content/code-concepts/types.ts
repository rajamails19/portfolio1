import type { Step } from "../steps";

/**
 * Topic -> examples -> tabs -> slides.
 *
 *   content/code-concepts/<topic>/topic.ts     the topic and its list of examples
 *   content/code-concepts/<topic>/<example>/   one example: example.ts and its files
 *   public/code-concepts/<topic>/<example>/    that example's pictures
 *
 * Each example is self-contained, so code from different sources is never mixed.
 */
export type Slide =
  | { kind: "steps"; label: string; steps: Step[] }
  | { kind: "image"; label: string; src: string; alt: string }
  | { kind: "code"; label: string; language: string; code: string };

export type TabKey = "code" | "output" | "images" | "explain";

export interface CodeExample {
  id: string;
  /** Where the story is set, e.g. "Netflix". */
  context: string;
  name: string;
  /** Website or LLM the code came from, when known. */
  source?: string;
  /** Original notebook, offered as a download. */
  notebook?: string;
  /** Short answer shown above the tabs. */
  summary: string[];
  /** A tab with no slides is not shown. */
  tabs: Partial<Record<TabKey, Slide[]>>;
}

export interface CodeConcept {
  id: string;
  title: string;
  tags: string[];
  examples: CodeExample[];
}

/** Picture slides for one folder under public/code-concepts/. */
export const imagesIn =
  (folder: string) =>
  (file: string, label: string, alt: string): Slide => ({
    kind: "image",
    label,
    alt,
    src: `/code-concepts/${folder}/${file}`,
  });

/**
 * Cuts one program into step-by-step slides, so the code is stored only once.
 * Each step starts at the line beginning with its marker and runs to the next one.
 */
export function codeSteps(language: string, program: string, steps: [string, string][]): Slide[] {
  const starts = steps.map(([, marker], i) => (i === 0 ? 0 : program.indexOf(`\n${marker}`) + 1));
  return [
    { kind: "code", label: "Full program", language, code: program.trimEnd() },
    ...steps.map(([label], i): Slide => ({
      kind: "code",
      label,
      language,
      code: program.slice(starts[i], starts[i + 1]).trimEnd(),
    })),
  ];
}
