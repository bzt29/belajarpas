import { expect, test } from "@playwright/test";
import { QUIZ_QUESTIONS } from "../src/features/quiz/data";

test("pilihan tunggal, tombol lanjut, dan navigasi sebelumnya menjaga jawaban", async ({
  page,
}) => {
  await page.goto("/kuis/");
  const next = page.getByRole("button", { name: "Lanjut", exact: true });
  await expect(next).toBeDisabled();
  await expect(page.getByRole("button", { name: "Sebelumnya" })).toHaveCount(0);
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();

  const first = page.getByRole("radio", {
    name: QUIZ_QUESTIONS[0].options[0].label,
    exact: true,
  });
  const second = page.getByRole("radio", {
    name: QUIZ_QUESTIONS[0].options[1].label,
    exact: true,
  });
  await first.check();
  await second.check();
  await expect(first).not.toBeChecked();
  await expect(second).toBeChecked();
  await expect(page.getByText("Pertanyaan 1 dari 8", { exact: true })).toBeVisible();
  await expect(page.getByText("1 dari 8 terjawab", { exact: true })).toBeVisible();
  await next.click();
  await expect(next).toBeDisabled();
  await page.getByRole("radio").nth(2).check();
  await page.getByRole("button", { name: "Sebelumnya" }).click();
  await expect(second).toBeChecked();
  await first.check();
  await next.click();
  await expect(page.getByRole("radio").nth(2)).toBeChecked();
  await expect(page.getByText("2 dari 8 terjawab", { exact: true })).toBeVisible();
});

test("delapan jawaban lengkap membuka data diri dan Browser Back mempertahankan sesi", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/kuis/");

  for (const [index, question] of QUIZ_QUESTIONS.entries()) {
    await expect(
      page.getByRole("heading", { level: 2, name: question.prompt, exact: true }),
    ).toBeFocused();
    const next = page.getByRole("button", {
      name: index === 7 ? "Lanjut ke Data Diri" : "Lanjut",
      exact: true,
    });
    await expect(next).toBeDisabled();
    await page.getByRole("radio", {
      name: question.options[index % 3].label,
      exact: true,
    }).check();
    await expect(next).toBeEnabled();
    await next.click();
  }

  await expect(page).toHaveURL("http://127.0.0.1:4173/data-diri/");
  await expect(page.getByRole("heading", { level: 1, name: "Satu langkah lagi untuk melihat hasilmu." })).toBeVisible();
  await page.goBack();
  await expect(page.getByText("Pertanyaan 8 dari 8", { exact: true })).toBeVisible();
  await expect(page.getByText("8 dari 8 terjawab", { exact: true })).toBeVisible();
  await expect(page.getByRole("radio").nth(1)).toBeChecked();
  expect(errors).toEqual([]);
});

for (const entry of ["header", "hero", "penutup"] as const) {
  test(`CTA ${entry} memulai sesi baru setelah kembali ke beranda`, async ({ page }) => {
    await page.goto("/kuis/");
    await page.getByRole("radio").first().check();
    await page.getByRole("button", { name: "Lanjut", exact: true }).click();
    await page.getByRole("radio").nth(1).check();
    await page.getByRole("link", { name: "BelajarPas", exact: true }).click();
    await expect(page).toHaveURL("http://127.0.0.1:4173/");

    // A plain route change must preserve the session until a start CTA is used.
    await page.goBack();
    await expect(page.getByText("Pertanyaan 2 dari 8", { exact: true })).toBeVisible();
    await expect(page.getByRole("radio").nth(1)).toBeChecked();
    await page.getByRole("link", { name: "BelajarPas", exact: true }).click();

    const start = entry === "header"
      ? page.getByRole("navigation", { name: "Navigasi utama" }).getByRole("link", { name: "Mulai Kuis" })
      : page.locator("main").getByRole("link", { name: "Mulai Kuis" }).nth(entry === "hero" ? 0 : 1);
    await start.click();

    await expect(page.getByText("Pertanyaan 1 dari 8", { exact: true })).toBeVisible();
    await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
    await expect(page.locator("input[type='radio']:checked")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Lanjut", exact: true })).toBeDisabled();
  });
}

test("Mulai Kuis pada route kuis yang sama juga mengosongkan progres", async ({ page }) => {
  await page.goto("/kuis/");
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: "Lanjut", exact: true }).click();
  await page.getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Mulai Kuis" }).click();
  await expect(page.getByText("Pertanyaan 1 dari 8", { exact: true })).toBeVisible();
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
});

test("refresh memulai sesi kosong tanpa penyimpanan browser", async ({ page }) => {
  await page.goto("/kuis/");
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: "Lanjut", exact: true }).click();
  await expect(page.getByText("Pertanyaan 2 dari 8", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Pertanyaan 1 dari 8", { exact: true })).toBeVisible();
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Lanjut", exact: true })).toBeDisabled();
});

test("kuis dapat dipakai dengan keyboard dan tidak melebar pada layar 360 px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/kuis/");
  await expect(page.getByRole("heading", { level: 2 })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("radio").first()).toBeFocused();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio").nth(1)).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Lanjut", exact: true })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 2 })).toBeFocused();
  await expect(page.getByRole("progressbar", { name: "Posisi pertanyaan" }))
    .toHaveAttribute("aria-valuenow", "2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
});
