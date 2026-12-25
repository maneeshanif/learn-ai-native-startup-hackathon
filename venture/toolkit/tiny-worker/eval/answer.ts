const LINE = /^\W*CATEGORY:\s*(.*)$/i;

export function readCategory(answer: string): string {
  const lines = answer.split("\n").map((l) => l.replace(/\*/g, "").trim());
  const last = lines.filter((l) => LINE.test(l)).at(-1);
  return last ? last.match(LINE)![1].trim().replace(/\.$/, "") : "";
}

export function readReason(answer: string): string {
  return answer
    .split("\n")
    .filter((l) => !LINE.test(l.replace(/\*/g, "").trim()))
    .join("\n")
    .trim();
}
