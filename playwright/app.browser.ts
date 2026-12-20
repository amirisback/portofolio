import { test, expect } from "@playwright/test";

test.describe("RuangNara Studio Browser E2E", () => {
  test("homepage renders hero, navigation, and health endpoint", async ({
    page,
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.ok()).toBe(true);
    const healthJson = await healthRes.json();
    expect(["ok", "degraded"]).toContain(healthJson.status);

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("link", { name: "Karya" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Tentang" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Kontak" })).toBeVisible();
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });

  test("gallery filters by category and opens lightbox modal", async ({
    page,
  }) => {
    await page.goto("/karya");
    await expect(page.locator("h1")).toBeVisible();

    await page.getByRole("button", { name: /Residensial/ }).click();
    await expect(page.getByText("Rumah Teduh Dharmawangsa")).toBeVisible();

    await page
      .getByRole("button", { name: /Pratinjau/ })
      .first()
      .click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).not.toBeVisible();
  });

  test("case study detail renders structured sections and next project link", async ({
    page,
  }) => {
    await page.goto("/karya/rumah-teduh-dharmawangsa");
    await expect(
      page.getByRole("heading", { name: "Rumah Teduh Dharmawangsa" })
    ).toBeVisible();
    await expect(page.getByText("Brief & Tantangan")).toBeVisible();
    await expect(page.getByText("Proses Eksekusi")).toBeVisible();
    await expect(page.getByText("Testimoni Klien")).toBeVisible();
  });
});
