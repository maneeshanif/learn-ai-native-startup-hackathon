export type Line = {
  id: string;
  amount: number; // whole paisa
  currency: string;
  direction: "in" | "out";
  date: string; // YYYY-MM-DD
  reference?: string;
  matchedTo?: string; // the bank line this entry is already matched to
};

export type Result = { status: "matched" | "ask" | "none"; entryIds: string[] };

const MAX_DAYS = 3;
const daysApart = (a: string, b: string) => Math.abs(Date.parse(a) - Date.parse(b)) / 86_400_000;

const none: Result = { status: "none", entryIds: [] };
const ask = (entries: Line[]): Result => ({ status: "ask", entryIds: entries.map((e) => e.id) });

// Suggests a match for one bank line. It changes nothing.
export function match(bank: Line, books: Line[]): Result {
  // Currency and direction must be the same, whatever else matches.
  const sameKind = books.filter((e) => e.currency === bank.currency && e.direction === bank.direction);
  const sameAmount = sameKind.filter((e) => e.amount === bank.amount);
  const near = (e: Line) => daysApart(e.date, bank.date) <= MAX_DAYS;
  const otherReference = (e: Line) => Boolean(bank.reference && e.reference && e.reference !== bank.reference);
  // A single answer is only "matched" if it is close in date, not used already, and the references don't disagree.
  const one = (e: Line): Result =>
    near(e) && !e.matchedTo && !otherReference(e) ? { status: "matched", entryIds: [e.id] } : ask([e]);

  // The reference number is the strongest clue.
  const sameReference = bank.reference ? sameAmount.filter((e) => e.reference === bank.reference) : [];
  if (sameReference.length === 1) return one(sameReference[0]!);
  if (sameReference.length > 1) return ask(sameReference);

  const nearby = sameAmount.filter(near);
  if (nearby.length === 1) return one(nearby[0]!);
  if (nearby.length > 1) return ask(nearby);

  // A split payment: two unused entries that add up to the bank line.
  const open = sameKind.filter((e) => near(e) && !e.matchedTo);
  const split = new Set<Line>();
  const seen = new Map<number, Line[]>(); // amount -> entries already looked at
  for (const entry of open) {
    for (const other of seen.get(bank.amount - entry.amount) ?? []) split.add(other).add(entry);
    seen.set(entry.amount, [...(seen.get(entry.amount) ?? []), entry]);
  }
  return split.size ? ask([...split]) : none;
}
