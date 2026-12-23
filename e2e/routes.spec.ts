import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: "Kenali cara belajar yang terasa pas buatmu." },
  { path: "/kuis/", heading: "Kuis Gaya Belajar" },
  { path: "/data-diri/", heading: "Data Diri" },
  { path: "/hasil/", heading: "Hasil Kuis" },
];

for (const { path, heading } of routes) {
  test(`route statis ${path} dapat dibuka langsung`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByRole("navigation", { name: "Navigasi utama" })).toBeVisible();
  });
}

test("navigasi antarhalaman bekerja pada hasil ekspor statis", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Navigasi utama" });

  for (const { label, path, heading } of [
    { label: "Kuis", path: "/kuis/", heading: "Kuis Gaya Belajar" },
    { label: "Data Diri", path: "/data-diri/", heading: "Data Diri" },
    { label: "Hasil", path: "/hasil/", heading: "Hasil Kuis" },
  ]) {
    await navigation.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(`http://127.0.0.1:4173${path}`);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
  }

  await page.getByRole("link", { name: "BelajarPas", exact: true }).click();
  await expect(page).toHaveURL("http://127.0.0.1:4173/");
  expect(errors).toEqual([]);
});
