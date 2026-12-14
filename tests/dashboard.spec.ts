import { test, expect } from "@playwright/test";
test("Pages serves health and sample data", async ({ request }) => {
  const health = await request.get("/api/health");
  expect(await health.json()).toMatchObject({
    status: "ok",
    service: "gym-track-api",
  });
  const result = await request.get("/api/workouts");
  expect((await result.json()).workouts).toHaveLength(5);
});
test("mobile dashboard filters, expands and reloads offline", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Connected");
  await expect(page.getByRole("article")).toHaveCount(5);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
  await page.getByRole("button", { name: "Legs", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.getByText("Leg press").click();
  await expect(page.getByText("Total volume · 2880 kg")).toBeVisible();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await expect(page.getByRole("status")).toHaveText("Connected");
  await expect
    .poll(() =>
      page.evaluate(async () => !!(await caches.match("/api/workouts"))),
    )
    .toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("status")).toHaveText("Offline");
  await expect(page.getByRole("article")).toHaveCount(5);
});
test("desktop refresh recovers after API failure", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.route("**/api/workouts", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("alert")).toBeVisible();
  await page.unroute("**/api/workouts");
  await page.getByText("Retry").click();
  await expect(page.getByRole("status")).toHaveText("Connected");
  await expect(page.getByRole("article")).toHaveCount(5);
});
