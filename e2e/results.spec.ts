import { expect, test } from "@playwright/test";
import { completeQuiz, submitParticipant } from "./helpers/quiz";

test("formulir menampilkan error, memfokuskan field invalid, dan memangkas spasi", async ({ page }) => {
  await completeQuiz(page);
  const name = page.getByRole("textbox", { name: "Nama", exact: true });
  const email = page.getByRole("textbox", { name: "Email", exact: true });
  const submit = page.getByRole("button", { name: "Lihat Hasilku" });
  await submit.click();
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Nama wajib diisi.", { exact: true })).toBeVisible();
  await expect(page.getByText("Email wajib diisi.", { exact: true })).toBeVisible();
  await name.fill("  Rani Pelajar  ");
  await email.fill("alamat-salah");
  await submit.click();
  await expect(email).toBeFocused();
  await expect(page).toHaveURL(/\/data-diri\/$/);
  await email.fill("  rani@example.com  ");
  await submit.click();
  await expect(page).toHaveURL(/\/hasil\/$/);
  await expect(page.getByText("Hai, Rani Pelajar!", { exact: true })).toBeVisible();
  await expect(page.locator("main")).not.toContainText("rani@example.com");
  expect(new URL(page.url()).search).toBe("");
});

test("hasil visual berisi tiga tips dan distribusi; mengulang menghapus peserta", async ({ page }) => {
  await completeQuiz(page);
  await submitParticipant(page);
  await expect(page.getByRole("heading", { level: 2, name: "Visual", exact: true })).toBeVisible();
  await expect(page.getByRole("list", { name: "Tips belajar" }).getByRole("listitem")).toHaveCount(3);
  await expect(page.getByRole("meter", { name: "Jumlah pilihan Visual" })).toHaveAttribute("aria-valuenow", "8");
  await expect(page.getByRole("meter", { name: "Jumlah pilihan Auditori" })).toHaveAttribute("aria-valuenow", "0");
  await expect(page.getByRole("meter", { name: "Jumlah pilihan Kinestetik" })).toHaveAttribute("aria-valuenow", "0");
  await page.getByRole("link", { name: "Ulangi Kuis" }).click();
  await expect(page).toHaveURL(/\/kuis\/$/);
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
  for (let index = 0; index < 8; index += 1) {
    await page.getByRole("radio").first().check();
    await page.getByRole("button", {
      name: index === 7 ? "Lanjut ke Data Diri" : "Lanjut", exact: true,
    }).click();
  }
  await expect(page.getByRole("textbox", { name: "Nama", exact: true })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "Email", exact: true })).toHaveValue("");
});

test("refresh halaman hasil mengosongkan sesi dan mengarahkan ke kuis", async ({ page }) => {
  await completeQuiz(page);
  await submitParticipant(page);
  await page.reload();
  await expect(page).toHaveURL(/\/kuis\/$/);
  await expect(page.getByText("0 dari 8 terjawab", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Hasil Kuis" })).toHaveCount(0);
});

test("perubahan jawaban mewajibkan formulir ulang dan memperbarui hasil", async ({ page }) => {
  await completeQuiz(page);
  await submitParticipant(page);
  await page.goBack();
  await expect(page.getByRole("textbox", { name: "Nama", exact: true })).toHaveValue("Rani Pelajar");
  await page.goBack();
  await expect(page.getByText("Pertanyaan 8 dari 8", { exact: true })).toBeVisible();
  await page.getByRole("radio").nth(2).check();
  await page.goForward();
  await expect(page).toHaveURL(/\/data-diri\/$/);
  await expect(page.getByRole("textbox", { name: "Nama", exact: true })).toHaveValue("");
  await page.goForward();
  await expect(page).toHaveURL(/\/data-diri\/$/);
  await expect(page.getByRole("heading", { name: "Hasil Kuis" })).toHaveCount(0);
  await submitParticipant(page, "Dina Pelajar", "dina@example.com");
  await expect(page.getByText("Hai, Dina Pelajar!", { exact: true })).toBeVisible();
  await expect(page.getByRole("meter", { name: "Jumlah pilihan Visual" })).toHaveAttribute("aria-valuenow", "7");
  await expect(page.getByRole("meter", { name: "Jumlah pilihan Kinestetik" })).toHaveAttribute("aria-valuenow", "1");
});

test("tombol kembali membuka pertanyaan kedelapan dengan pilihan tetap tersimpan", async ({ page }) => {
  await completeQuiz(page);
  await page.getByRole("button", { name: "Kembali ke Kuis" }).click();
  await expect(page.getByText("Pertanyaan 8 dari 8", { exact: true })).toBeVisible();
  await expect(page.getByRole("radio").first()).toBeChecked();
  await page.getByRole("button", { name: "Lanjut ke Data Diri" }).click();
  await expect(page).toHaveURL(/\/data-diri\/$/);
});
