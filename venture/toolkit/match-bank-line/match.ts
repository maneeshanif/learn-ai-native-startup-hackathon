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

export function match(_bank: Line, _books: Line[]): Result {
  throw new Error("not written yet");
}
