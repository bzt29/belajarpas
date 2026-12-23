import { describe, expect, it } from "vitest";
import { validateParticipant } from "./validation";

describe("validateParticipant", () => {
  it("accepts valid input and trims surrounding whitespace", () => {
    const result = validateParticipant({
      name: "  Siti Rahma  ",
      email: "  siswa@example.com  ",
    });

    expect(result).toEqual({
      valid: true,
      data: { name: "Siti Rahma", email: "siswa@example.com" },
    });
  });

  it("accepts boundary lengths for name and email", () => {
    const minName = "ab";
    const maxName = "a".repeat(80);
    const maxEmail = `${"a".repeat(242)}@example.com`;

    expect(maxEmail).toHaveLength(254);

    expect(
      validateParticipant({ name: minName, email: "a@b.co" }).valid,
    ).toBe(true);
    expect(
      validateParticipant({ name: maxName, email: maxEmail }).valid,
    ).toBe(true);
  });

  it("rejects empty, whitespace-only, too-short, and too-long names", () => {
    for (const badName of ["", "   ", "A", "  A  ", "a".repeat(81)]) {
      const result = validateParticipant({
        name: badName,
        email: "siswa@example.com",
      });
      expect(result.valid).toBe(false);
      if (!result.valid) {
        expect(result.errors.name).toBeTruthy();
        expect(result.errors.email).toBeUndefined();
      }
    }
  });

  it("rejects empty, malformed, and overly long emails", () => {
    const tooLongEmail = `${"a".repeat(243)}@example.com`;
    expect(tooLongEmail).toHaveLength(255);

    const invalidEmails = [
      "",
      "   ",
      "siswa",
      "siswa@",
      "@example.com",
      "siswa@example",
      "siswa name@example.com",
      "a@b@c.com",
      tooLongEmail,
    ];

    for (const badEmail of invalidEmails) {
      const result = validateParticipant({
        name: "Budi",
        email: badEmail,
      });
      expect(result.valid).toBe(false);
      if (!result.valid) {
        expect(result.errors.email).toBeTruthy();
        expect(result.errors.name).toBeUndefined();
      }
    }
  });

  it("returns errors for both fields when both are invalid", () => {
    const result = validateParticipant({ name: " ", email: "salah" });

    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.name).toBeTruthy();
      expect(result.errors.email).toBeTruthy();
      expect(result.errors.name).not.toContain("—");
      expect(result.errors.email).not.toContain("—");
    }
  });
});
