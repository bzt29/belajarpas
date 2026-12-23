import type {
  Participant,
  ParticipantFieldErrors,
  ParticipantValidationResult,
} from "./types";

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateParticipant(
  input: Participant,
): ParticipantValidationResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const errors: ParticipantFieldErrors = {};

  if (name.length === 0) {
    errors.name = "Nama wajib diisi.";
  } else if (name.length < MIN_NAME_LENGTH) {
    errors.name = `Nama minimal terdiri dari ${MIN_NAME_LENGTH} karakter.`;
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Nama maksimal terdiri dari ${MAX_NAME_LENGTH} karakter.`;
  }

  if (email.length === 0) {
    errors.email = "Email wajib diisi.";
  } else if (email.length > MAX_EMAIL_LENGTH) {
    errors.email = `Email maksimal terdiri dari ${MAX_EMAIL_LENGTH} karakter.`;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email =
      "Masukkan format email yang valid, misalnya siswa@example.com.";
  }

  if (errors.name || errors.email) {
    return { valid: false, errors };
  }

  return { valid: true, data: { name, email } };
}
