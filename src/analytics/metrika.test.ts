import { describe, expect, it } from "vitest";
import { analyticsConfig, CONSENT_MAX_AGE, publicPath, readConsent, referrerOrigin } from "./metrika";

const origin = "https://zinpages.ru";
const env = { VITE_ZIN_METRIKA_ENABLED: "true", VITE_ZIN_METRIKA_POLICY_VERSION: "2026-12-11",
  VITE_ZIN_METRIKA_NOTICE_PATH: "/privacy/analytics.html" };

describe("Metrika privacy gates", () => {
  it("fails closed by default, on deploy previews, and without the notice or its version", () => {
    expect(analyticsConfig({}, origin)).toBeNull();
    expect(analyticsConfig(env, "https://zin-pages.vercel.app")).toBeNull();
    expect(analyticsConfig({ ...env, VITE_ZIN_METRIKA_POLICY_VERSION: "" }, origin)).toBeNull();
    expect(analyticsConfig({ ...env, VITE_ZIN_METRIKA_NOTICE_PATH: "//example.org/privacy" }, origin)).toBeNull();
    expect(analyticsConfig(env, origin)).toEqual({ version: "2026-12-11", notice: "/privacy/analytics.html" });
  });

  it("excludes editor, private flows, user pages and unlisted marketing pages", () => {
    for (const p of ["/editor", "/login", "/register", "/reset-password", "/dashboard", "/preview",
      "/u/example", "/templates/anything", "/not-found"]) expect(publicPath(p)).toBeNull();
    expect(["/", "/templates/", "/explore"].map(publicPath)).toEqual(["/", "/templates", "/explore"]);
  });

  it("reads only explicit, unexpired choices on the current policy", () => {
    const n = 1_000;
    const record = { choice: "allow", version: "v1", until: n + CONSENT_MAX_AGE };
    expect(readConsent(JSON.stringify(record), "v1", n)).toEqual(record);
    expect(readConsent(JSON.stringify(record), "v2", n)).toBeNull();
    expect(readConsent(JSON.stringify(record), "v1", record.until)).toBeNull();
    expect(readConsent(JSON.stringify({ ...record, until: record.until + 1 }), "v1", n)).toBeNull();
    expect(readConsent("true", "v1", n)).toBeNull();
  });

  it("strips referrer paths, queries, credentials, and fragments", () => {
    expect(referrerOrigin("https://example.org/find?q=private#token", origin)).toBe("https://example.org/");
    expect(referrerOrigin(origin + "/login?token=private", origin)).toBe("");
    expect(referrerOrigin("data:text/html,test", origin)).toBe("");
  });
});
