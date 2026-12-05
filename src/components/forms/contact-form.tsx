"use client";

import Link from "next/link";
import { ArrowUpRight, CircleCheck, LoaderCircle } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  businessTypes,
  interests,
  leadSchema,
  type Lead,
} from "@/lib/lead-schema";

export function ContactForm({
  product,
  mode,
}: {
  product?: Lead["interest"];
  mode: "off" | "local" | "resend";
}) {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      business: "",
      email: "",
      phone: "",
      message: "",
      website: "",
      interest: product,
    },
  });
  const [notice, setNotice] = useState<{ success: boolean; text: string }>();
  const status = useRef<HTMLParagraphElement>(null);
  const previous = useRef<{ payload: string; id: string } | null>(null);
  const isOff = mode === "off";

  function announce(success: boolean, text: string) {
    setNotice({ success, text });
    status.current?.focus();
  }

  async function submit(values: Lead) {
    setNotice(undefined);
    const payload = JSON.stringify(values);
    if (previous.current?.payload !== payload)
      previous.current = { payload, id: crypto.randomUUID() };
    try {
      const response = await fetch("/api/iletisim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, requestId: previous.current.id }),
        signal: AbortSignal.timeout(14000),
      });
      const result = (await response.json()) as { code?: string };
      if (
        response.ok &&
        (result.code === "stored" || result.code === "accepted")
      ) {
        announce(
          true,
          result.code === "stored"
            ? "Örnek talep yerel test dosyasına kaydedildi."
            : "Talebiniz iletim için alındı.",
        );
        previous.current = null;
        reset();
        return;
      }
      if (result.code === "rate") {
        announce(
          false,
          "Kısa sürede çok sayıda talep gönderildi. Lütfen 10 dakika sonra tekrar deneyin.",
        );
        return;
      }
      announce(
        false,
        "Talebiniz iletilemedi. Bilgilerinizi kontrol edip tekrar deneyin.",
      );
    } catch {
      announce(
        false,
        "Bağlantı tamamlanamadı. Durumu doğrulamak için tekrar deneyin.",
      );
    }
  }

  function errorFor(name: keyof Lead) {
    const message = errors[name]?.message;
    return message ? (
      <span className="field-error" id={`error-${name}`}>
        {message}
      </span>
    ) : null;
  }

  const fieldState = (name: keyof Lead) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
  });

  return (
    <form
      className="contact-form"
      noValidate
      onSubmit={(event) => void handleSubmit(submit)(event)}
    >
      {isOff && (
        <p className="form-banner">
          İletişim formu şu anda talep kabul etmiyor.
        </p>
      )}
      {mode === "local" && (
        <p className="form-banner">
          Yerel test modu. Yalnızca örnek bilgiler kullanın.
        </p>
      )}
      <fieldset disabled={isOff || isSubmitting}>
        <legend className="visually-hidden">İletişim bilgileri</legend>
        <div className="field-grid">
          <label>
            Ad soyad
            <input
              autoComplete="name"
              required
              maxLength={100}
              {...register("name")}
              {...fieldState("name")}
            />
            {errorFor("name")}
          </label>
          <label>
            İşletme adı
            <input
              autoComplete="organization"
              required
              maxLength={120}
              {...register("business")}
              {...fieldState("business")}
            />
            {errorFor("business")}
          </label>
          <label>
            E-posta
            <input
              type="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={254}
              {...register("email")}
              {...fieldState("email")}
            />
            {errorFor("email")}
          </label>
          <label>
            <span>
              Telefon <span className="field-optional">(isteğe bağlı)</span>
            </span>
            <input
              type="tel"
              autoComplete="tel"
              maxLength={30}
              {...register("phone")}
              {...fieldState("phone")}
            />
            {errorFor("phone")}
          </label>
          <label>
            İşletme türü
            <select
              autoComplete="off"
              defaultValue=""
              required
              {...register("businessType")}
              {...fieldState("businessType")}
            >
              <option value="" disabled>
                İşletme türünü seçin
              </option>
              {Object.entries(businessTypes).map(([id, title]) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
            {errorFor("businessType")}
          </label>
          <label>
            İlgilenilen ürün
            <select
              autoComplete="off"
              defaultValue={product ?? ""}
              required
              {...register("interest")}
              {...fieldState("interest")}
            >
              <option value="" disabled>
                Ürün seçin
              </option>
              {Object.entries(interests).map(([id, title]) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
            {errorFor("interest")}
          </label>
          <label className="field-message">
            Mesaj
            <textarea
              autoComplete="off"
              rows={5}
              maxLength={2000}
              required
              {...register("message")}
              {...fieldState("message")}
            />
            {errorFor("message")}
          </label>
          <div className="visually-hidden" aria-hidden="true">
            <label>
              Web sitesi
              <input
                tabIndex={-1}
                autoComplete="off"
                maxLength={200}
                {...register("website")}
              />
            </label>
          </div>
        </div>
      </fieldset>
      <p className="form-privacy">
        Bilgileriniz talebinizin değerlendirilmesi için kullanılır. Ayrıntılar
        için <Link href="/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link> ve{" "}
        <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link> sayfalarını
        okuyabilirsiniz.
      </p>
      <button
        className="button button-primary"
        type="submit"
        disabled={isOff || isSubmitting}
      >
        {isSubmitting ? "Gönderiliyor…" : "Talebi gönder"}
        {isSubmitting ? (
          <LoaderCircle className="spinner" size={18} aria-hidden="true" />
        ) : (
          <ArrowUpRight size={18} aria-hidden="true" />
        )}
      </button>
      <p
        ref={status}
        className={`form-feedback${notice?.success ? " success" : ""}`}
        tabIndex={-1}
        aria-live="polite"
      >
        {notice?.success && <CircleCheck size={18} aria-hidden="true" />}
        {notice?.text}
      </p>
    </form>
  );
}
