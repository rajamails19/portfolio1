import { codeSteps, imagesIn, type CodeExample } from "../../types";
import program from "./program.py?raw";

const img = imagesIn("features-labels-weights-bias/netflix-ranking");

export const netflixRanking: CodeExample = {
  id: "netflix-ranking",
  context: "Netflix",
  name: "Personalization & Recommendation",
  summary: [
    "In our personalization pipeline, we converted historical customer interactions into ==features and engagement labels==.",
    "I analyzed the model's **learned coefficients** to understand whether ^^global popularity^^ was disproportionately influencing recommendations compared with __individual preferences__.",
  ],
  tabs: {
    code: codeSteps("python", program, [
      ["1 · Features", "import pandas"],
      ["2 · Labels", "# LABELS:"],
      ["3 · Weights & bias", "# Train the model"],
      ["4 · Four unseen movies", "# Four unseen movies"],
      ["5 · Predict & rank", "# Predict the probability"],
    ]),
    output: [
      img(
        "02-recommendation-ranking.png",
        "Ranking & printed output",
        "Predicted probability of liking each movie, with the printed weights and bias",
      ),
    ],
    images: [img("01-netflix-rows.webp", "Netflix homepage", "Rows of movies on Netflix")],
    explain: [
      {
        kind: "steps",
        label: "Real enterprise engineering problem",
        steps: [
          { icon: "🎬", line: "Netflix Personalization & Recommendation Engineering project" },
          {
            icon: "🏢",
            line: "Our recommendation engine has shortlisted ==four movies==.",
            more: [{ line: "But which movie should appear **first** on your Netflix homepage?" }],
          },
          {
            icon: "👻",
            line: "You like supernatural movies,",
            more: [{ line: "but some other genres are __globally popular__." }],
          },
          {
            icon: "⚖️",
            line: "Our model needs to determine how much **importance** to give each signal",
            more: [
              { line: "when ranking movies." },
              { icon: "💡", line: "That is where ==weights== come into play." },
            ],
          },
          {
            icon: "🐍",
            line: "Small Python program",
            more: [
              { line: "We'll reuse the same ==16 historical movies== from our previous program." },
            ],
          },
        ],
      },
      img(
        "03-concepts-and-weights.png",
        "Concepts & weights",
        "What each concept means, and the two learned weights",
      ),
      {
        kind: "steps",
        label: "Think like a senior ML Engineer",
        steps: [
          { icon: "👀", line: "Did you notice something interesting?" },
          {
            icon: "📊",
            line: "The model recommends **Popular Comedy** above **New Supernatural**,",
            more: [{ line: "even though supernatural is your ^^favorite genre^^." }],
          },
          {
            icon: "⚖️",
            line: "The learned weight for popularity is ==higher==",
            more: [{ line: "than the weight for your personal genre preference." }],
          },
          {
            icon: "🔎",
            line: "As an ML Engineer, I would investigate:",
            more: [
              {
                icon: "❓",
                line: "Is our historical interaction data __disproportionately representing popular movies__?",
              },
              {
                icon: "❓",
                line: "Are we recommending already-popular content __at the expense of personalization__?",
              },
              {
                icon: "❓",
                line: "Can we improve the features to better represent __long-term customer interests__?",
              },
            ],
          },
          {
            icon: "🏷️",
            line: "This is a genuine recommendation engineering challenge known as ==popularity bias==.",
          },
          {
            icon: "⚠️",
            line: "Our small synthetic example illustrates how such a problem might emerge;",
            more: [{ line: "the weights alone do ^^not prove^^ harmful bias." }],
          },
        ],
      },
    ],
  },
};
