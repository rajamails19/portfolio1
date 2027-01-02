/**
 * Long text shown as short steps: a line, with the rest of its sentence indented under `more`.
 * Read top to bottom, the lines must give back the words exactly as given.
 * Highlighting: ==key idea==  __action or result__  **term**  ^^problem^^  `code`
 */
export interface Step {
  /** Picture marker that says what the step is about without adding words. */
  icon: string;
  line: string;
  more?: { icon?: string; line: string }[];
}
