import { expect, test } from "./fixtures";
import { completeQuiz, submitParticipant } from "./helpers/quiz";
import { STYLE_DETAILS } from "../src/features/quiz/data";

for (const { style, option } of [
  { style: "auditori", option: 1 },
  { style: "kinestetik", option: 2 },
] as const) {
  test(`alur penuh kategori ${style} menampilkan skor dan tips yang sesuai`, async ({ page }) => {
    await completeQuiz(page, Array(8).fill(option));
    await submitParticipant(page);
    const detail = STYLE_DETAILS[style];
    await expect(page.getByRole("heading", { level: 2, name: detail.label, exact: true })).toBeVisible();
    await expect(page.getByRole("meter", { name: `Jumlah pilihan ${detail.label}` })).toHaveAttribute("aria-valuenow", "8");
    const tips = page.getByRole("list", { name: "Tips belajar" }).getByRole("listitem");
    await expect(tips).toHaveText([...detail.tips]);
    await expect(page.getByRole("note")).toHaveCount(0);
  });
}

for (const { name, choices, primary, scores } of [
  { name: "4–4–0", choices: [0, 0, 0, 0, 1, 1, 1, 1], primary: "Auditori", scores: [4, 4, 0] },
  { name: "3–3–2 dengan dua jawaban terakhir di luar seri", choices: [1, 1, 1, 0, 0, 0, 2, 2], primary: "Visual", scores: [3, 3, 2] },
]) {
  test(`hasil seri ${name} mengikuti jawaban terakhir di antara kategori seri`, async ({ page }) => {
    await completeQuiz(page, choices);
    await submitParticipant(page);
    await expect(page.getByRole("heading", { level: 2, name: primary, exact: true })).toBeVisible();
    const note = page.getByRole("note");
    await expect(note).toContainText("Visual dan Auditori");
    await expect(note).toContainText("jawaban paling akhir di antara kategori tersebut");
    for (const [index, category] of ["Visual", "Auditori", "Kinestetik"].entries()) {
      await expect(page.getByRole("meter", { name: `Jumlah pilihan ${category}` })).toHaveAttribute("aria-valuenow", String(scores[index]));
    }
  });
}

test("seluruh kuis, formulir, dan pengulangan dapat diselesaikan lewat keyboard", async ({ page }) => {
  await page.goto("/kuis/");
  for (let index = 0; index < 8; index += 1) {
    await expect(page.getByRole("heading", { level: 2 })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("radio").first()).toBeFocused();
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    if (index > 0) await page.keyboard.press("Tab");
    const next = page.getByRole("button", {
      name: index === 7 ? "Lanjut ke Data Diri" : "Lanjut", exact: true,
    });
    await expect(next).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page.getByRole("textbox", { name: "Nama", exact: true })).toBeFocused();
  await page.keyboard.type("Rani Keyboard");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("textbox", { name: "Email", exact: true })).toBeFocused();
  await page.keyboard.type("keyboard@example.com");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Lihat Hasilku" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Hasil Kuis" })).toBeVisible();

  const restart = page.getByRole("link", { name: "Ulangi Kuis" });
  for (let index = 0; index < 12; index += 1) {
    if (await restart.evaluate((element) => element === document.activeElement)) break;
    await page.keyboard.press("Tab");
  }
  await expect(restart).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
});

for (const viewport of [
  { width: 360, height: 800 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]) {
  test(`formulir dan hasil tetap terbaca pada ${viewport.width}x${viewport.height}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await completeQuiz(page);
    await page.getByRole("button", { name: "Lihat Hasilku" }).click();
    await expect(page.locator("main").getByRole("alert")).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    for (const control of await page.locator("main input, main button").all()) {
      expect((await control.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    }
    await page.screenshot({ path: testInfo.outputPath("formulir-error.png"), fullPage: true });

    const longName = "N".repeat(80);
    await submitParticipant(page, longName);
    await expect(page.getByText(`Hai, ${longName}!`, { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
    await expect(page.getByRole("list", { name: "Tips belajar" }).getByRole("listitem")).toHaveCount(3);
    await page.screenshot({ path: testInfo.outputPath("hasil.png"), fullPage: true });
  });
}

test("isian dummy tidak menjadi HTML, terkirim melalui jaringan, atau disimpan browser", async ({ page, context }) => {
  const name = "Rani <b>Demo</b>";
  const email = "privacy-demo@example.com";
  let leaked = false;
  const markers = [name, email, encodeURIComponent(name), encodeURIComponent(email)];
  page.on("request", (request) => {
    const content = request.url() + (request.postData() ?? "");
    if (markers.some((marker) => content.includes(marker))) leaked = true;
  });
  await completeQuiz(page);
  await submitParticipant(page, name, email);
  await expect(page.getByText(`Hai, ${name}!`, { exact: true })).toBeVisible();
  await expect(page.locator("main b")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(email);
  expect(new URL(page.url()).search).toBe("");
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
  expect(await context.cookies()).toEqual([]);
  expect(leaked).toBe(false);
});

test("refresh formulir menghapus isian sementara dan kembali ke kuis", async ({ page }) => {
  await completeQuiz(page);
  await page.getByRole("textbox", { name: "Nama", exact: true }).fill("Nama Sementara");
  await page.reload();
  await expect(page).toHaveURL(/\/kuis\/$/);
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
  await expect(page.getByRole("textbox")).toHaveCount(0);
});

test("Browser Back setelah mengulang tidak menampilkan hasil peserta lama", async ({ page }) => {
  await completeQuiz(page);
  await submitParticipant(page);
  await page.getByRole("link", { name: "Ulangi Kuis" }).click();
  await page.goBack();
  await expect(page).toHaveURL(/\/kuis\/$/);
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Hasil Kuis" })).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("Rani Pelajar");
});

test("pilihan yang tidak berubah mempertahankan peserta dan pengisian sebelumnya", async ({ page }) => {
  await completeQuiz(page);
  await submitParticipant(page);
  await page.goBack();
  await page.getByRole("button", { name: "Kembali ke Kuis" }).click();
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: "Lanjut ke Data Diri" }).click();
  await expect(page.getByRole("textbox", { name: "Nama", exact: true })).toHaveValue("Rani Pelajar");
  await expect(page.getByRole("textbox", { name: "Email", exact: true })).toHaveValue("rani@example.com");
});
