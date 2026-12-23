import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: "Kenali cara belajar yang terasa pas buatmu." },
  { path: "/kuis/", heading: "Kuis Gaya Belajar" },
];

for (const { path, heading } of routes) {
  test(`route statis ${path} dapat dibuka langsung`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(
      page.getByRole("navigation", { name: "Navigasi utama" }),
    ).toBeVisible();
  });
}

for (const path of ["/data-diri/", "/hasil/"]) {
  test(`akses langsung ${path} tanpa sesi diarahkan ke kuis`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL("http://127.0.0.1:4173/kuis/");
    await expect(page.getByRole("heading", { level: 1, name: "Kuis Gaya Belajar" })).toBeVisible();
    await expect(page.getByRole("textbox")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Hasil Kuis" })).toHaveCount(0);
  });
}

test("semua CTA landing page, FAQ, dan tautan header berfungsi", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");

  await page
    .getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Cara Kerja" })
    .click();
  await expect(page).toHaveURL(/#cara-kerja$/);

  await page.getByRole("link", { name: "Lihat Cara Kerja" }).click();
  await expect(page).toHaveURL(/#cara-kerja$/);

  const faqTrigger = page.locator("summary", {
    hasText: "Apakah saya perlu membuat akun?",
  });
  await faqTrigger.click();
  await expect(
    page.getByText("Tidak perlu. Kamu bisa langsung mengerjakan kuis"),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Mulai Kuis" })
    .click();
  await expect(page).toHaveURL("http://127.0.0.1:4173/kuis/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Kuis Gaya Belajar" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "BelajarPas", exact: true }).click();
  await expect(page).toHaveURL("http://127.0.0.1:4173/");

  const mainStartLinks = page.locator("main").getByRole("link", {
    name: "Mulai Kuis",
  });
  await expect(mainStartLinks).toHaveCount(2);
  await mainStartLinks.first().click();
  await expect(page).toHaveURL("http://127.0.0.1:4173/kuis/");

  await page.getByRole("link", { name: "BelajarPas", exact: true }).click();
  await page
    .locator("main")
    .getByRole("link", { name: "Mulai Kuis" })
    .last()
    .click();
  await expect(page).toHaveURL("http://127.0.0.1:4173/kuis/");

  expect(errors).toEqual([]);
});

for (const viewport of [
  { width: 360, height: 800 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]) {
  test(`landing page tanpa scroll horizontal pada ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    const buttons = page.locator("a:not([href='#konten-utama']), button, summary");
    const count = await buttons.count();
    for (let i = 0; i < count; i += 1) {
      const el = buttons.nth(i);
      const isVisible = await el.isVisible();
      if (!isVisible) continue;
      const box = await el.boundingBox();
      if (box) {
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
    }

    const skipLink = page.locator("a[href='#konten-utama']");
    await skipLink.focus();
    const skipBox = await skipLink.boundingBox();
    expect(skipBox?.height).toBeGreaterThanOrEqual(44);
  });
}
