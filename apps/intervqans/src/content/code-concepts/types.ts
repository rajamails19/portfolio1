/**
 * One topic = one folder here plus its pictures in public/code-concepts/<id>/.
 * The page gives every topic the same four tabs; each tab is a set of slides.
 */
export type Slide =
  | { kind: "image"; label: string; src: string; alt: string }
  | { kind: "code"; label: string; language: string; code: string };

export type TabKey = "code" | "output" | "images" | "explain";

export interface CodeConcept {
  id: string;
  title: string;
  tags: string[];
  /** Short answer shown above the tabs. */
  summary: string[];
  /** A tab with no slides is not shown. */
  tabs: Record<TabKey, Slide[]>;
}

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
