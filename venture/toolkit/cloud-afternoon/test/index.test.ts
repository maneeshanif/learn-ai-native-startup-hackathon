import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

const call = async (path: string) => {
	const response = await exports.default.fetch(`https://example.com${path}`);
	return { status: response.status, body: await response.text() };
};

it("says hello", async () => {
	expect(await call("/hello")).toEqual({ status: 200, body: "Hello from the toolkit" });
});

it("keeps one counter for each shop", async () => {
	expect((await call("/count/shop-a")).body).toBe("1");
	expect((await call("/count/shop-a")).body).toBe("2");
	expect((await call("/count/shop-b")).body).toBe("1");
});

it("answers 404 to anything else", async () => {
	expect((await call("/count/")).status).toBe(404);
});

it("refuses /rows without the test header", async () => {
	expect((await call("/rows")).status).toBe(400);
});
