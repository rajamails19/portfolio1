import type { CodeConcept } from "../types";
import { llmRouter } from "./llm-router/example";
import { netflixRanking } from "./netflix-ranking/example";

export const featuresLabelsWeightsBias: CodeConcept = {
  id: "features-labels-weights-bias",
  title: "Features, Labels, Weights & Bias",
  tags: ["AI/ML", "Python", "Logistic Regression"],
  examples: [netflixRanking, llmRouter],
};
