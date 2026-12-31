import { codeSteps, type CodeConcept, type Slide } from "../types";
import program from "./program.py?raw";

const img = (file: string, label: string, alt: string): Slide => ({
  kind: "image",
  label,
  alt,
  src: `/code-concepts/overfitting-underfitting/${file}`,
});

export const overfittingUnderfitting: CodeConcept = {
  id: "overfitting-underfitting",
  title: "Overfitting vs Underfitting",
  tags: ["AI/ML", "Netflix", "Python", "Decision Tree"],
  summary: [
    "I would train the recommendation model using six months of customer interaction data and validate it against the following month's activity using metrics such as ==Precision@K and NDCG@K==.",
    "The ultimate business goal isn't simply to recommend what you already like — it's also to **discover what you might like**.",
  ],
  tabs: {
    code: [
      ...codeSteps("python", program, [
        ["1 · Training data", "import pandas"],
        ["2 · Unseen data", "# July:"],
        ["3 · Train 3 models", "results = []"],
        ["4 · Draw the chart", "# All three models finished"],
      ]),
      img(
        "07-execution-flow.png",
        "Execution flow",
        "Execution flow: train, collect, DataFrame, chart",
      ),
    ],
    output: [
      img("08-colab-output.webp", "Colab run", "Colab chart of wrong predictions per model"),
    ],
    images: [
      img(
        "01-netflix-three-fits.png",
        "Under · Over · Good fit",
        "Netflix underfitting vs overfitting",
      ),
      img(
        "02-training-vs-unseen.webp",
        "Training vs unseen data",
        "January to June movies and July movies",
      ),
    ],
    explain: [
      img("03-four-july-movies.webp", "1 · Four July movies", "Four unseen July movies"),
      img(
        "04-model-predictions.png",
        "2 · What each predicted",
        "Predictions of each model per movie",
      ),
      img("05-chart-explained.png", "3 · The chart", "Wrong predictions chart, explained"),
      img(
        "06-real-difference.png",
        "The real difference",
        "Underfitting, overfitting and good fit compared",
      ),
    ],
  },
};
