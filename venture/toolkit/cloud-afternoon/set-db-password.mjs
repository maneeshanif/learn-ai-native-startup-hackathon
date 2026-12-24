// Run this yourself. It makes a random password for the worker_app role, writes it to
// .dev.vars (git-ignored), and puts the matching SQL on your clipboard. It prints no secret.
import { spawnSync } from "node:child_process";
import { randomInt } from "node:crypto";
import { writeFileSync } from "node:fs";

const host = "ep-nameless-tooth-bnui3kh8-pooler.c-10.us-east-2.aws.neon.tech";
const letters = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
const password = Array.from({ length: 32 }, () => letters[randomInt(letters.length)]).join("");

writeFileSync(
	new URL(".dev.vars", import.meta.url),
	`DATABASE_URL="postgresql://worker_app:${password}@${host}/neondb?sslmode=require"\n`,
);
const copied = spawnSync("clip", { input: `alter role worker_app login password '${password}';` });
if (copied.status !== 0) throw new Error("Could not copy to the clipboard.");
console.log("Saved .dev.vars. Now paste into the Neon SQL editor (Ctrl+V) and click Run.");
