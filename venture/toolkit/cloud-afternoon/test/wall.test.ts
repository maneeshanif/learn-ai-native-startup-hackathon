import { neon } from "@neondatabase/serverless";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";

// Needs DATABASE_URL in .dev.vars (the worker_app role, never the owner). Skipped without it.
const url = (env as { DATABASE_URL?: string }).DATABASE_URL;

describe.skipIf(!url)("the wall between shops", () => {
	const asShop = async (shop: string, wanted?: string) => {
		const sql = neon(url!);
		const [, rows] = await sql.transaction([
			sql`select set_config('app.company_id', ${shop}, true)`,
			wanted
				? sql`select company_id from notes where company_id = ${wanted}`
				: sql`select company_id from notes`,
		]);
		return rows.map((row) => row.company_id);
	};

	it("shows shop A only its own rows", async () => {
		const seen = await asShop("shop-a");
		expect(seen.length).toBeGreaterThan(0);
		expect(new Set(seen)).toEqual(new Set(["shop-a"]));
	});

	it("shows shop A nothing when it asks for shop B", async () => {
		expect(await asShop("shop-a", "shop-b")).toEqual([]);
	});

	it("shows nothing when no shop is set", async () => {
		const sql = neon(url!);
		expect(await sql`select company_id from notes`).toEqual([]);
	});

	it("refuses to write a row for another shop", async () => {
		const sql = neon(url!);
		await expect(
			sql.transaction([
				sql`select set_config('app.company_id', 'shop-a', true)`,
				sql`insert into notes (company_id, body) values ('shop-b', 'should fail')`,
			]),
		).rejects.toThrow(/row-level security/);
	});
});
