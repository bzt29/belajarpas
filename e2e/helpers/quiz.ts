import { expect, type Page } from "@playwright/test";

export async function completeQuiz(
  page: Page,
  choices: readonly number[] = Array(8).fill(0),
) {
  if (choices.length !== 8) throw new Error("Fixture kuis harus berisi 8 pilihan.");
  await page.goto("/");
  await page.getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Mulai Kuis" }).click();
  for (const [index, choice] of choices.entries()) {
    await page.getByRole("radio").nth(choice).check();
    await page.getByRole("button", {
      name: index === 7 ? "Lanjut ke Data Diri" : "Lanjut", exact: true,
    }).click();
  }
  await expect(page).toHaveURL(/\/data-diri\/$/);
}

export async function submitParticipant(
  page: Page,
  name = "Rani Pelajar",
  email = "rani@example.com",
) {
  await page.getByRole("textbox", { name: "Nama", exact: true }).fill(name);
  await page.getByRole("textbox", { name: "Email", exact: true }).fill(email);
  await page.getByRole("button", { name: "Lihat Hasilku" }).click();
  await expect(page).toHaveURL(/\/hasil\/$/);
}
