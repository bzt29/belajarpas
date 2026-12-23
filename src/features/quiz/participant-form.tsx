"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { TextField } from "@/components/text-field";
import { useQuiz } from "./provider";
import type { Participant, ParticipantFieldErrors } from "./types";
import { validateParticipant } from "./validation";

export function ParticipantForm() {
  const { state, submitParticipant, setQuestionIndex } = useQuiz();
  const router = useRouter();
  const [values, setValues] = useState<Participant>(
    () => state.participant ?? { name: "", email: "" },
  );
  const [errors, setErrors] = useState<ParticipantFieldErrors>({});
  const nameInput = useRef<HTMLInputElement>(null);
  const emailInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameInput.current?.focus();
  }, []);

  function updateField(field: keyof Participant, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateParticipant(values);

    if (!validation.valid) {
      setErrors(validation.errors);
      if (validation.errors.name) nameInput.current?.focus();
      else emailInput.current?.focus();
      return;
    }

    submitParticipant(validation.data);
    router.push("/hasil");
  }

  function returnToQuiz() {
    setQuestionIndex(7);
    router.push("/kuis");
  }

  return (
    <section aria-labelledby="judul-data-diri" className="mx-auto max-w-[720px]">
      <p className="text-sm font-semibold text-indigo-600">Data Diri</p>
      <h1
        id="judul-data-diri"
        className="mt-3 text-3xl font-bold leading-tight tracking-tight"
      >
        Satu langkah lagi untuk melihat hasilmu.
      </h1>
      <p id="petunjuk-data-diri" className="mt-4 leading-relaxed text-slate-600">
        Ini demo. Gunakan nama dan email contoh; isian tidak dikirim atau
        disimpan oleh aplikasi.
      </p>

      <div className="mt-6">
        <Card padding="lg" radius="3xl">
          <form
            noValidate
            autoComplete="off"
            aria-describedby="petunjuk-data-diri"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <TextField
              ref={nameInput}
              id="participant-name"
              name="name"
              label="Nama"
              type="text"
              placeholder="Nama kamu"
              required
              minLength={2}
              maxLength={80}
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              error={errors.name}
            />
            <TextField
              ref={emailInput}
              id="participant-email"
              name="email"
              label="Email"
              type="email"
              inputMode="email"
              placeholder="siswa@example.com"
              required
              maxLength={254}
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              error={errors.email}
            />
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-between">
              <Button variant="secondary" onClick={returnToQuiz}>
                Kembali ke Kuis
              </Button>
              <Button type="submit">Lihat Hasilku</Button>
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}
