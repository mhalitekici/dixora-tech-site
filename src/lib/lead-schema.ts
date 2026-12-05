import { z } from "zod";

export const businessTypes = {
  restaurant: "Restoran",
  cafe: "Kafe",
  hotel: "Otel veya pansiyon",
  dorm: "Öğrenci yurdu",
  office: "Ofis",
  multibranch: "Çok şubeli işletme",
  other: "Diğer",
} as const;

export const interests = {
  pos: "Dixora POS",
  wifi: "Dixora WiFi",
  both: "Her iki ürün",
  other: "Diğer iş birlikleri",
} as const;

export const leadSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Adınızı ve soyadınızı girin.")
      .max(100, "En fazla 100 karakter girebilirsiniz."),
    business: z
      .string()
      .trim()
      .min(2, "İşletme adını girin.")
      .max(120, "En fazla 120 karakter girebilirsiniz."),
    email: z
      .string()
      .trim()
      .max(254)
      .pipe(z.email("Geçerli bir e-posta adresi girin.")),
    phone: z
      .string()
      .trim()
      .max(30)
      .refine(
        (value) =>
          !value ||
          (/^[+0-9 ()-]+$/.test(value) && value.replace(/\D/g, "").length >= 7),
        "Geçerli bir telefon numarası girin.",
      ),
    businessType: z.enum(
      Object.keys(businessTypes) as (keyof typeof businessTypes)[],
      { error: "İşletme türünü seçin." },
    ),
    interest: z.enum(Object.keys(interests) as (keyof typeof interests)[], {
      error: "İlgilendiğiniz ürünü seçin.",
    }),
    message: z
      .string()
      .trim()
      .min(10, "Mesajınızı en az 10 karakterle yazın.")
      .max(2000, "Mesaj en fazla 2.000 karakter olabilir."),
    website: z.string().max(200),
  })
  .strict();

export const submittedLead = leadSchema
  .extend({ requestId: z.uuid() })
  .strict();
export type Lead = z.infer<typeof leadSchema>;
