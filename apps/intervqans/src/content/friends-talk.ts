/**
 * "Just Friends-Humans Talk": plain lines, said the way people say them.
 * To add one, append an entry to `friendsTalk`; a new subject also goes in TALK_TOPICS.
 *
 * Break the talk into `steps`, with the rest of a sentence indented under `more`.
 * Read top to bottom, the lines must give back the words exactly as given.
 * Highlighting: ==key idea==  __action or result__  **term**  ^^problem^^  `code`
 */
export const TALK_TOPICS = {
  personalization: { label: "Personalization", emoji: "🎯", color: "oklch(0.78 0.13 235)" },
  llmRouting: { label: "LLM Routing", emoji: "🔀", color: "oklch(0.8 0.15 155)" },
  overfitting: { label: "Overfitting", emoji: "🌳", color: "oklch(0.78 0.16 45)" },
} as const;

export interface TalkStep {
  /** Picture marker that says what the step is about without adding words. */
  icon: string;
  line: string;
  more?: { icon?: string; line: string }[];
}

export interface Talk {
  id: string;
  topic: keyof typeof TALK_TOPICS;
  title: string;
  steps: TalkStep[];
}

export const friendsTalk: Talk[] = [
  {
    id: "popularity-vs-preferences",
    topic: "personalization",
    title: "Global popularity vs individual preferences",
    steps: [
      {
        icon: "📍",
        line: "In our personalization pipeline,",
        more: [
          { line: "we converted __historical customer interactions__" },
          { line: "into ==features== and ==engagement labels==." },
        ],
      },
      {
        icon: "🔍",
        line: "I analyzed the model's **learned coefficients**",
        more: [
          { line: "to understand whether ^^global popularity^^" },
          { line: "was **disproportionately influencing** recommendations" },
          { line: "compared with __individual preferences__." },
        ],
      },
    ],
  },
  {
    id: "llm-router",
    topic: "llmRouting",
    title: "Prototype LLM router",
    steps: [
      { icon: "🛠️", line: "I built a prototype **LLM router** on simulated logs." },
      {
        icon: "📄",
        line: "Each row is a request,",
        more: [
          { line: "with features like ==retrieval score== and ==tool calls==," },
          { line: "and the label is whether the ^^small model failed^^." },
        ],
      },
      {
        icon: "🧮",
        line: "**Logistic regression** learns a **weight** per feature plus a **bias**,",
        more: [{ line: "and outputs a ==failure risk==." }],
      },
      { icon: "🚦", line: "==Above 30%==, I route to the __large model__." },
      {
        icon: "📈",
        line: "In simulation,",
        more: [
          { icon: "💰", line: "that __halved cost__ versus using only the large model," },
          {
            icon: "✅",
            line: "and __cut bad answers from 34% to about 7%__ versus using only the small one.",
          },
        ],
      },
    ],
  },
  {
    id: "max-depth-overfitting",
    topic: "overfitting",
    title: "Reducing overfitting with max_depth",
    steps: [
      { icon: "📍", line: "While developing a **recommendation model**," },
      {
        icon: "👀",
        line: "I observed that an unrestricted **Decision Tree**",
        more: [
          { icon: "✅", line: "achieved __perfect training accuracy__" },
          { icon: "❌", line: "but ^^performed poorly on future customer interactions^^." },
        ],
      },
      {
        icon: "🔧",
        line: "By controlling the `max_depth` hyperparameter,",
        more: [{ icon: "🏁", line: "I __reduced overfitting__ and __improved generalization__." }],
      },
    ],
  },
];
