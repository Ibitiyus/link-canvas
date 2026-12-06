import { expect, test } from "@playwright/test";

test("desktop camera follows scroll in both directions and cleans up on navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const home = page.locator(".collage-home");
  const opening = page.locator(".collage-opening");
  const camera = page.locator(".collage-camera");
  const cameraDepth = () =>
    camera.evaluate((el) => {
      const transform = getComputedStyle(el).transform;
      return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m43;
    });
  await expect(home).toHaveAttribute("data-motion", "cinematic");
  expect(await cameraDepth()).toBe(0);

  await page.mouse.move(1100, 330);
  await expect
    .poll(() =>
      opening.evaluate((el) => el.style.getPropertyValue("--pointer-x")),
    )
    .not.toBe("");
  await page.mouse.wheel(0, 1050);
  await expect.poll(cameraDepth).toBeGreaterThan(150);
  await expect
    .poll(() =>
      opening.evaluate((el) => Math.round(el.getBoundingClientRect().top)),
    )
    .toBe(0);
  await expect(
    page.getByRole("heading", { name: "Под бумагой." }),
  ).toBeVisible();

  await page.mouse.wheel(0, -1200);
  await expect.poll(cameraDepth).toBe(0);
  await page.mouse.wheel(0, 1300);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(300);
  await page.keyboard.press("Home");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect.poll(cameraDepth).toBe(0);
  await page.getByRole("link", { name: "Создать ZIN", exact: true }).click();
  await expect(page).toHaveURL(/\/editor$/);
  await expect
    .poll(() =>
      page.evaluate(() => document.documentElement.classList.contains("lenis")),
    )
    .toBe(false);
  expect(errors).toEqual([]);
});

test("reduced motion resets pinned scenes and keeps the playground operable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const home = page.locator(".collage-home");
  await expect(home).toHaveAttribute("data-motion", "cinematic");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(home).not.toHaveAttribute("data-motion", "cinematic");
  await expect(page.locator(".collage-opening")).toHaveCSS(
    "position",
    "relative",
  );
  await expect(page.locator(".collage-block-gif img")).toHaveJSProperty(
    "currentSrc",
    new URL("/demo/signal-still.svg", page.url()).href,
  );
  await page.getByRole("link", { name: "Попробовать" }).click();
  const showcase = page.getByTestId("showcase");
  await showcase.getByRole("button", { name: "Смотреть пример" }).click();
  await expect(
    showcase.getByRole("button", { name: "Редактировать пример" }),
  ).toBeVisible();
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
]) {
  test(`touch layout at ${viewport.width}px uses the continuous page and native sandbox`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({ viewport, hasTouch: true });
    try {
      const page = await context.newPage();
      await page.goto(baseURL!);
      await expect(page.locator(".collage-opening")).toHaveCSS(
        "position",
        "relative",
      );
      await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(viewport.width);
      await page.getByRole("link", { name: "К песочнице" }).tap();
      await expect(page).toHaveURL(/#playground$/);
      await page
        .getByTestId("showcase")
        .getByRole("button", { name: "Смотреть пример" })
        .tap();
      await expect(
        page
          .getByTestId("showcase")
          .getByRole("button", { name: "Редактировать пример" }),
      ).toBeVisible();
    } finally {
      await context.close();
    }
  });
}

test("short laptop viewport keeps scroll-driven collage depth", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto("/");
  const layer = page.locator(".collage-sheet-poster");
  const depth = () =>
    layer.evaluate((element) => {
      const { transform, translate } = getComputedStyle(element);
      const matrixDepth =
        transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m43;
      return matrixDepth + (parseFloat(translate.split(" ")[2]) || 0);
    });

  const initialDepth = await depth();
  await page.mouse.wheel(0, 300);
  await expect.poll(depth).toBeGreaterThan(initialDepth + 10);
  await page.mouse.wheel(0, -600);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect.poll(depth).toBeCloseTo(initialDepth, 1);
  await expect(page.locator(".collage-opening")).toHaveCSS(
    "position",
    "relative",
  );
});
