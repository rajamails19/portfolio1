/**
 * Rich text supports inline markers (works in "text", "list" items, "callout"):
 *   ==highlight==   → gold highlight background
 *   __underline__   → bold green underline
 *   **bold**        → bold + gold color
 *   ^^rose^^        → soft rose highlight
 *   `code`          → inline code chip
 *   [label](url)    → external link
 */
export type Block =
  | { type: "text"; content: string; indent?: boolean }
  | { type: "heading"; content: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; language: string; content: string }
  | { type: "callout"; variant?: "info" | "warn" | "tip" | "spotlight"; content: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string }
  | { type: "link"; href: string; label: string }
  | { type: "links"; items: { href: string; label: string; description?: string }[] }
  | {
      type: "flow";
      title?: string;
      direction?: "horizontal" | "vertical";
      nodes: { label: string; sub?: string; tone?: "gold" | "ember" | "mint" | "sky" }[];
    }
  | { type: "accordion"; items: AccordionItem[] }
  | { type: "slideshow"; slides: { src: string; alt: string; caption?: string }[] }
  | { type: "quiz"; questions: QuizQuestion[] }
  | { type: "notes"; certCode: string };

/** Multiple-choice question; `answer` is the index into `options`. */
export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

/** A collapsible row whose content can itself contain nested accordions. */
export interface AccordionItem {
  title: string;
  badge?: string;
  content: Block[];
}

export interface QAItem {
  id: string;
  question: string;
  category?: string;
  subCategory?: string;
  tags?: string[];
  difficulty?: "Easy" | "Medium" | "Hard";
  /** Importance tiers this entry starts in (before the owner marks it): "simp" / "imp". */
  tiers?: ("simp" | "imp")[];
  answer: Block[];
}

export interface Section {
  slug: string;
  title: string;
  tagline: string;
  emoji: string;
  gradient: string;
  items: QAItem[];
}
