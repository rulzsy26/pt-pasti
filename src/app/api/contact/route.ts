import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/schemas/contact";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Data formulir belum valid." },
      { status: 400 },
    );
  }

  const { name, email, phone, subject, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // bot: diam-diam diabaikan

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return NextResponse.json(
      { ok: false, message: "Layanan email belum dikonfigurasi." },
      { status: 503 },
    );
  }

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: email,
    subject: `[Website] ${subject}`,
    text: `Nama: ${name}\nEmail: ${email}\nTelepon: ${phone}\n\n${message}`,
  });

  if (error) {
    return NextResponse.json(
      { ok: false, message: "Pesan gagal dikirim. Silakan coba lagi." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
