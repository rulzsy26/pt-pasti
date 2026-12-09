"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/schemas/contact";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

const field = "mt-2 w-full rounded-sm border border-navy-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-300 focus:border-brand-600 aria-[invalid=true]:border-red-600";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold">
        {label}
        {children}
      </label>
      {error && <p role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactInput) {
    setStatus({ kind: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: { ok: boolean; message?: string } = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ kind: "error", message: data.message ?? "Pesan gagal dikirim. Silakan coba lagi." });
        return;
      }
      reset();
      setStatus({ kind: "success" });
    } catch {
      setStatus({ kind: "error", message: "Koneksi bermasalah. Periksa jaringan Anda lalu coba lagi." });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-busy={isSubmitting}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nama" error={errors.name?.message}>
          <input {...register("name")} autoComplete="name" aria-invalid={!!errors.name} className={field} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} className={field} />
        </Field>
        <Field label="Nomor telepon" error={errors.phone?.message}>
          <input {...register("phone")} type="tel" autoComplete="tel" aria-invalid={!!errors.phone} className={field} />
        </Field>
        <Field label="Subjek" error={errors.subject?.message}>
          <input {...register("subject")} aria-invalid={!!errors.subject} className={field} />
        </Field>
      </div>
      <Field label="Pesan" error={errors.message?.message}>
        <textarea {...register("message")} rows={6} aria-invalid={!!errors.message} className={field} />
      </Field>

      {/* Honeypot antibot: disembunyikan dari pengguna */}
      <div className="hidden" aria-hidden>
        <label>Website <input {...register("website")} tabIndex={-1} autoComplete="off" /></label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-navy-900 px-7 font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {isSubmitting ? "Mengirim…" : "Kirim pesan"}
      </button>

      <div aria-live="polite">
        {status.kind === "success" && (
          <p className="flex items-start gap-2 rounded-sm bg-green-50 p-4 text-green-900">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden />
            Pesan terkirim. Kami akan menghubungi Anda secepatnya.
          </p>
        )}
        {status.kind === "error" && (
          <p className="flex items-start gap-2 rounded-sm bg-red-50 p-4 text-red-900">
            <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
