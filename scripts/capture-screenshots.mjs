import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const base = process.env.SCREENSHOT_BASE_URL ?? "http://127.0.0.1:4173/";
const output = new URL("../docs/screenshots/", import.meta.url);
await mkdir(output, { recursive: true });

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base);
  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.screenshot({ path: fileURLToPath(new URL("01-landing.png", output)), fullPage: true });

  await page.getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Mulai Kuis" }).click();
  await page.setViewportSize({ width: 360, height: 800 });
  await page.getByRole("radio").first().check();
  await page.screenshot({ path: fileURLToPath(new URL("02-kuis.png", output)), fullPage: true });

  const choices = [0, 1, 0, 2, 0, 1, 0, 0];
  for (const [index, choice] of choices.entries()) {
    await page.getByRole("radio").nth(choice).check();
    await page.getByRole("button", {
      name: index === 7 ? "Lanjut ke Data Diri" : "Lanjut", exact: true,
    }).click();
  }
  await page.getByRole("textbox", { name: "Nama", exact: true }).fill("Rani Pelajar");
  await page.getByRole("textbox", { name: "Email", exact: true }).fill("rani@example.com");
  await page.getByRole("button", { name: "Lihat Hasilku" }).click();
  await page.getByRole("heading", { level: 1, name: "Hasil Kuis" }).waitFor();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.screenshot({ path: fileURLToPath(new URL("03-hasil.png", output)), fullPage: true });
  console.log("Saved 3 screenshots to docs/screenshots.");
} finally {
  await browser.close();
}
