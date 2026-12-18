// The entry text and its gate self-check, kept apart from the writer
// in main.ts so the line can be audited without running anything.

// Chosen from 18 candidates by elimination tournament against the judge
// criteria in order: bug-report subject line with the reporter to
// blame, general-audience laugh, unmistakable blunder, one breath with
// the turn last, concrete and fresh. The reporter confesses a nightly
// habit while still filing it as the app's fault, and the motive is
// the final turn: to confirm she's miserable.
export const ENTRY: string =
  "Bug: Dating app keeps recommending my ex; I only check her profile nightly to confirm she's miserable";

// Gate self-check (kit: UTF-8, 1-200 characters, not only whitespace),
// tightened to the brief's shape: exactly one subject line starting
// "Bug:", no links, placeholders or control characters.
export function validate(text: string): string[] {
  const problems: string[] = [];
  const chars: number = [...text].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 200) problems.push(`length ${chars} outside 1-200`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("not a single line");
  if (/https?:\/\/|www\./i.test(text)) problems.push("contains a link");
  if (/[{}<>]/.test(text)) problems.push("contains a template placeholder");
  if (/[\u0000-\u001F\u007F]/.test(text))
    problems.push("contains control characters");
  if (!text.startsWith("Bug: ")) problems.push("not a bug-report subject line");
  return problems;
}
