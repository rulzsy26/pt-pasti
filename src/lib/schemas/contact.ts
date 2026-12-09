import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(100),
  email: z.email("Format email tidak valid"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-\s]{8,20}$/, "Nomor telepon tidak valid"),
  subject: z.string().trim().min(3, "Subjek minimal 3 karakter").max(150),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter").max(3000),
  // Honeypot: harus kosong. Diisi bot, bukan manusia.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
