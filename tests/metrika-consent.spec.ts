import { test, expect, type Page } from "@playwright/test";

const URL = "http://127.0.0.1:5180";
const TAG = "https://mc.yandex.ru/metrika/tag.js?id=115010664";
const mock = `window.ym = (...a) => (window.__ymCalls ||= []).push(a);`;

async function intercept(page: Page) {
  const requests: string[] = [];
  await page.route("**/*", async r => {
    const url = r.request().url();
    if (url.startsWith(URL + "/")) return r.continue();
    if (url === TAG) {
      requests.push(url);
      return r.fulfill({ contentType: "application/javascript", body: mock });
    }
    return r.abort();
  });
  return requests;
}

async function calls(page: Page) {
  return page.evaluate(() => (window as Window & { __ymCalls?: unknown[][] }).__ymCalls ?? []);
}

test("no requests before consent, after reject, or after reload", async ({ page }) => {
  test.skip(process.env.ZIN_METRIKA_E2E !== "1", "Run with the Metrika test fixture");
  const requests = await intercept(page);
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Не разрешать" })).toBeVisible();
  expect(requests).toEqual([]);
  expect(await calls(page)).toEqual([]);
  await page.getByRole("button", { name: "Не разрешать" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Настройки аналитики" })).toBeVisible();
  expect(requests).toEqual([]);
  expect(await calls(page)).toEqual([]);
});

test("opt-in is minimal; withdrawal and direct private visits send no new requests", async ({ page }) => {
  test.skip(process.env.ZIN_METRIKA_E2E !== "1", "Run with the Metrika test fixture");
  const requests = await intercept(page);
  await page.goto("/?from=DO_NOT_SEND#DO_NOT_SEND");
  await page.getByRole("button", { name: "Разрешить аналитику" }).click();
  await expect.poll(() => calls(page)).toHaveLength(2);
  expect(await calls(page)).toEqual([
    [115010664, "init", { defer: true, accurateTrackBounce: false, clickmap: false,
      disableYtm: true, ecommerce: false, trackHash: false, trackLinks: false, webvisor: false }],
    [115010664, "hit", "https://zinpages.ru/", { referer: "", title: "" }],
  ]);
  expect(requests).toEqual([TAG]);

  // The actual SPA navigation to the editor stops the running tag without
  // loading it again. The direct auth entry point remains free of requests.
  await page.locator('a[href="/editor"]').first().click();
  await expect(page).toHaveURL(/\/editor$/);
  await expect.poll(() => calls(page)).toHaveLength(3);
  expect((await calls(page)).at(-1)).toEqual([115010664, "destruct"]);
  await page.goto("/login?token=DO_NOT_SEND");
  await expect(page.getByRole("complementary", { name: "Настройки аналитики" })).toHaveCount(0);
  expect(requests).toEqual([TAG]);
  await page.goto("/");
  await expect.poll(() => calls(page)).toHaveLength(2);
  await page.getByRole("button", { name: "Настройки аналитики" }).click();
  await page.getByRole("button", { name: "Не разрешать" }).click();
  await expect.poll(() => calls(page)).toHaveLength(3);
  expect((await calls(page)).at(-1)).toEqual([115010664, "destruct"]);
  await page.reload();
  await expect(page.getByRole("button", { name: "Настройки аналитики" })).toBeVisible();
  expect(requests).toEqual([TAG, TAG]);
  expect(await calls(page)).toEqual([]);
});
