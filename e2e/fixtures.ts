import { expect, test as base } from "@playwright/test";

export const test = base.extend<{ runtimeAudit: void }>({
  runtimeAudit: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (
        message.type() === "error" ||
        (message.type() === "warning" && /hydrat|did not match/i.test(message.text()))
      ) {
        errors.push(message.text());
      }
    });
    await use();
    expect(errors, "Tidak boleh ada console error, pageerror, atau hydration warning").toEqual([]);
  }, { auto: true }],
});

export { expect };
