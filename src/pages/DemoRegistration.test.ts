import { describe, expect, it } from "vitest";
import { parseDemoUrl } from "./DemoRegistration";

describe("demo registration destination", () => {
  it("accepts only a dedicated HTTPS gateway origin", () => {
    expect(parseDemoUrl("https://example.region.apigw.yandexcloud.net")).toBe("https://example.region.apigw.yandexcloud.net/");
    expect(parseDemoUrl("https://example.apigw.yandexcloud.net")).toBe("https://example.apigw.yandexcloud.net/");
  });
  it("rejects pasted URLs with redirects, credentials or foreign origins", () => {
    for (const raw of ["", "http://example.apigw.yandexcloud.net", "https://example.apigw.yandexcloud.net.evil.example",
      "https://functions.yandexcloud.net/example", "https://x@example.apigw.yandexcloud.net",
      "https://example.apigw.yandexcloud.net/?next=https://elsewhere.test", "https://example.apigw.yandexcloud.net/callback"]) {
      expect(parseDemoUrl(raw)).toBeNull();
    }
  });
});
