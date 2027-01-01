import { codeSteps, imagesIn, type CodeExample, type Slide } from "../../types";
import firstShoppers from "./output-first-shoppers.txt?raw";
import scores from "./output-scores.txt?raw";
import program from "./program.py?raw";

const FOLDER = "overfitting-underfitting/grocery-coupon";
const img = imagesIn(FOLDER);
const printed = (label: string, text: string): Slide => ({
  kind: "code",
  label,
  language: "output",
  code: text.trimEnd(),
});

export const groceryCoupon: CodeExample = {
  id: "grocery-coupon",
  context: "Grocery",
  name: "Coupon story",
  notebook: `/code-concepts/${FOLDER}/overfitting_coupon_demo.ipynb`,
  summary: [
    "Will a shopper use the coupon we send? Run each cell with **Shift + Enter**.",
    "The shoppers are made up by code, so we know the real pattern and can check what each model learned.",
  ],
  tabs: {
    code: codeSteps("python", program, [
      ["Setup", "# STORY:"],
      ["1 · Make the data", "# ---------- STEP 1"],
      ["2 · Split the data", "# ---------- STEP 2"],
      ["3 · Train 3 models", "# ---------- STEP 3"],
      ["4 · Chart 1", "# ---------- STEP 4"],
      ["5 · Chart 2", "# ---------- STEP 5"],
    ]),
    output: [
      printed("First 5 shoppers", firstShoppers),
      printed("Train vs test scores", scores),
      img(
        "chart-1-what-each-learned.png",
        "Chart 1 · What each learned",
        "What the underfit, good fit and overfit models learned",
      ),
      img(
        "chart-2-when-memorizing-starts.png",
        "Chart 2 · When memorizing starts",
        "Train and test accuracy as the tree gets deeper",
      ),
    ],
  },
};
