import { expect, test } from "vitest";
import { buildApp } from "./app.js";

test("health ok saat DB hidup", async () => {
  const app = buildApp({ query: async () => ({}) });
  const res = await app.inject({ method: "GET", url: "/api/health" });
  expect(res.statusCode).toBe(200);
  expect(res.json().status).toBe("ok");
});

test("health 503 saat DB mati", async () => {
  const app = buildApp({ query: async () => { throw new Error("down"); } });
  const res = await app.inject({ method: "GET", url: "/api/health" });
  expect(res.statusCode).toBe(503);
});