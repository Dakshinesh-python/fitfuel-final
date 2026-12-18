import request from "supertest";
import { createApp } from "../src/app";

const app = createApp();

describe("GET /health", () => {
  it("returns 200 and ok status", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

describe("API Docs (Swagger / OpenAPI)", () => {
  it("serves OpenAPI spec at /openapi.json and /api/openapi.json", async () => {
    for (const path of ["/openapi.json", "/api/openapi.json"]) {
      const res = await request(app).get(path);
      expect(res.status).toBe(200);
      expect(res.body.openapi).toBe("3.0.3");
      expect(res.body.paths["/api/auth/login"]).toBeDefined();
    }
  });

  it("redirects /docs and /api/docs to trailing slash and serves Swagger UI", async () => {
    for (const path of ["/docs", "/api/docs"]) {
      const redirectRes = await request(app).get(path);
      expect(redirectRes.status).toBe(301);
      expect(redirectRes.headers.location).toBe(`${path}/`);

      const uiRes = await request(app).get(`${path}/`);
      expect(uiRes.status).toBe(200);
      expect(uiRes.text).toContain("swagger-ui");

      const assetRes = await request(app).get(`${path}/swagger-ui-init.js`);
      expect(assetRes.status).toBe(200);
    }
  });
});

describe("Unknown route", () => {
  it("returns 404", async () => {
    const res = await request(app).get("/api/does-not-exist");
    expect(res.status).toBe(404);
  });
});
