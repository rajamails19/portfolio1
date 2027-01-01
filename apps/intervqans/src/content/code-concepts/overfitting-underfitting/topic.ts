import type { CodeConcept } from "../types";
import { groceryCoupon } from "./grocery-coupon/example";
import { netflixMovies } from "./netflix-movies/example";

export const overfittingUnderfitting: CodeConcept = {
  id: "overfitting-underfitting",
  title: "Overfitting vs Underfitting",
  tags: ["AI/ML", "Python", "Decision Tree"],
  // New code from another website or LLM = one more folder, added to this list.
  examples: [netflixMovies, groceryCoupon],
};
