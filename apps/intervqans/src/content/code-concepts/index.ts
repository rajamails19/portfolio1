import { featuresLabelsWeightsBias } from "./features-labels-weights-bias/topic";
import { overfittingUnderfitting } from "./overfitting-underfitting/topic";
import type { CodeConcept } from "./types";

/** Add a new topic: make its folder, then add it to this list. Shown in this order. */
export const codeConcepts: CodeConcept[] = [overfittingUnderfitting, featuresLabelsWeightsBias];
