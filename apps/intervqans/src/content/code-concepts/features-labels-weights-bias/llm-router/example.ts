import { codeSteps, imagesIn, type CodeExample } from "../../types";
import program from "./program.py?raw";

const img = imagesIn("features-labels-weights-bias/llm-router");

export const llmRouter: CodeExample = {
  id: "llm-router",
  context: "Enterprise",
  name: "LLM Router",
  summary: [
    "I built a prototype **LLM router** on simulated gateway logs.",
    "The features are signals available before inference, like ==retrieval score and tool calls==. The label is whether the small model ^^failed evaluation^^.",
    "In simulation, it __halved cost__ against sending everything to the large model, and __cut bad answers from 34% to about 6%__ against using only the small one.",
    "The weights also showed that ==retrieval quality was the biggest lever==, so fixing RAG could beat paying for a bigger model.",
  ],
  tabs: {
    code: codeSteps("python", program, [
      ["1 · Features", "import torch"],
      ["2 · Label", "# 2. LABEL"],
      ["3 · Weights & bias", "# 3. WEIGHTS"],
      ["4 · Route requests", "# 4. ROUTE"],
    ]),
    output: [
      img(
        "02-real-output.png",
        "Real output",
        "Weights and bias before and after learning, and cost and bad answers for each strategy",
      ),
      {
        kind: "steps",
        label: "Two live requests",
        steps: [
          {
            icon: "💵",
            line: "Assumes ==$0.002 and $0.030== per request,",
            more: [{ line: "and that the large model **always passes**." }],
          },
          {
            icon: "🚦",
            line: "Two live requests:",
            more: [
              {
                icon: "🟢",
                line: "Strong retrieval, short prompt, no tools: **0.8% risk** → __small model__",
              },
              {
                icon: "🔴",
                line: "Weak retrieval, 3K tokens, 3 tools, multi-intent: **94.8% risk** → ==large model==",
              },
            ],
          },
        ],
      },
    ],
    explain: [
      {
        kind: "steps",
        label: "The system",
        steps: [
          {
            icon: "🏢",
            line: "an AI platform team's core: an **LLM router** that decides which model handles each request.",
            more: [{ line: "I'm running it first so the numbers are real." }],
          },
          { icon: "🏷️", line: "Features, Labels, Weights and Bias: Enterprise LLM Router" },
          {
            icon: "🚪",
            line: "System: every AI request in the company passes through ==one LLM gateway==.",
            more: [
              { line: "The router predicts whether the cheap small model will ^^fail^^," },
              { line: "and sends __only risky requests__ to the expensive large model." },
            ],
          },
        ],
      },
      img(
        "01-terms.png",
        "Terms in this system",
        "Features, label, weights and bias in the LLM router",
      ),
    ],
  },
};
