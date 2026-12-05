"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const storageKey = "dixora-analytics-v1";
type Choice = "accepted" | "declined";
declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function command(...args: unknown[]) {
  if (!args.length) return;
  window.dataLayer ??= [];
  // The Google tag consumes the arguments object produced by its gtag wrapper.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function AnalyticsConsent({ id }: { id: string }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousURL = useRef<string | null>(null);
  const path = usePathname();

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(storageKey);
    } catch {
      /* use the current visit */
    }
    queueMicrotask(() => {
      if (saved === "accepted" || saved === "declined") setChoice(saved);
      else setDialogOpen(true);
    });
  }, []);

  useEffect(() => {
    if (dialogOpen && !dialog.current?.open) dialog.current?.show();
    if (!dialogOpen && dialog.current?.open) dialog.current.close();
  }, [dialogOpen]);

  useEffect(() => {
    if (choice !== "accepted") return;
    const explicitURL = new URL(path, window.location.origin).href;
    Reflect.set(window, `ga-disable-${id}`, false);
    if (!document.getElementById("dixora-ga")) {
      command("js", new Date());
      command("config", id, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.id = "dixora-ga";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      document.head.append(script);
    }
    if (explicitURL !== previousURL.current) {
      command("event", "page_view", {
        page_location: explicitURL,
        page_title: document.title,
      });
      previousURL.current = explicitURL;
    }
  }, [choice, id, path]);

  function choose(value: Choice) {
    if (value === "declined") {
      Reflect.set(window, `ga-disable-${id}`, true);
      previousURL.current = null;
      for (const cookie of document.cookie.split(";")) {
        const key = cookie.split("=")[0]?.trim();
        if (!key || !/^_ga(?:_[A-Z0-9]+)?$/.test(key)) continue;
        document.cookie = `${key}=; Max-Age=0; Path=/; SameSite=Lax`;
        document.cookie = `${key}=; Max-Age=0; Path=/; Domain=${window.location.hostname}; SameSite=Lax`;
      }
    }
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      /* use the current visit */
    }
    setChoice(value);
    setDialogOpen(false);
  }

  return (
    <>
      <button
        className="analytics-toggle"
        type="button"
        onClick={() => setDialogOpen(true)}
      >
        Çerez tercihleri
      </button>
      <dialog
        ref={dialog}
        className="consent-panel"
        aria-labelledby="cookie-heading"
        onClose={() => setDialogOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setDialogOpen(false);
        }}
      >
        <h2 id="cookie-heading">Çerez tercihleri</h2>
        <p>
          İzin verirseniz site ziyaretlerini Google Analytics ile ölçeriz.{" "}
          <Link href="/cerez-politikasi" onClick={() => setDialogOpen(false)}>
            Çerez Politikası
          </Link>
        </p>
        <div className="button-row">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => choose("declined")}
          >
            Reddet
          </button>
          <button
            type="button"
            className="button button-primary"
            onClick={() => choose("accepted")}
          >
            İzin ver
          </button>
        </div>
      </dialog>
    </>
  );
}
