import { neon } from "@neondatabase/serverless";
import { DurableObject, env, exports } from "cloudflare:workers";

// One object per name. The name "company:<shop>" decides whose counter it holds.
export class Counter extends DurableObject {
	async increment(): Promise<number> {
		const next = ((await this.ctx.storage.get<number>("count")) ?? 0) + 1;
		await this.ctx.storage.put("count", next);
		return next;
	}
}

async function rows(company: string): Promise<Response> {
	const url = (env as { DATABASE_URL?: string }).DATABASE_URL;
	if (!url) return new Response("DATABASE_URL is not set", { status: 500 });
	const sql = neon(url);
	// One transaction: the setting is local to it, so it can't leak into the next request.
	const [, notes] = await sql.transaction([
		sql`select set_config('app.company_id', ${company}, true)`,
		sql`select company_id, body from notes`,
	]);
	return Response.json(notes);
}

export default {
	async fetch(request: Request): Promise<Response> {
		const { pathname } = new URL(request.url);
		if (pathname === "/hello") return new Response("Hello from the toolkit");

		const shop = pathname.match(/^\/count\/([a-z0-9-]{1,40})$/)?.[1];
		if (shop) {
			const count = await exports.Counter.getByName(`company:${shop}`).increment();
			return new Response(String(count));
		}

		if (pathname === "/rows") {
			// Toolkit only: anyone can send any header. From step 20 the company comes from the sign-in.
			const company = request.headers.get("x-test-company");
			if (!company) return new Response("Send the x-test-company header", { status: 400 });
			return rows(company);
		}

		return new Response("Not found", { status: 404 });
	},
} satisfies ExportedHandler;
