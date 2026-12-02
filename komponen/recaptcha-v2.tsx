"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          theme?: "light" | "dark";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

interface PropertiRecaptchaV2 {
  onTokenChange: (token: string) => void;
  resetCounter: number;
}

export function RecaptchaV2({
  onTokenChange,
  resetCounter,
}: PropertiRecaptchaV2) {
  const wadahRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const [skripSiap, setSkripSiap] = useState(false);

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || "";

  const inisialisasiWidget = useCallback(() => {
    if (!siteKey || !wadahRef.current || !window.grecaptcha) return;
    if (widgetIdRef.current !== null) return;

    window.grecaptcha.ready(() => {
      if (!wadahRef.current || !window.grecaptcha || widgetIdRef.current !== null) {
        return;
      }
      widgetIdRef.current = window.grecaptcha.render(wadahRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: (token: string) => onTokenChange(token),
        "expired-callback": () => onTokenChange(""),
        "error-callback": () => onTokenChange(""),
      });
    });
  }, [onTokenChange, siteKey]);

  useEffect(() => {
    if (window.grecaptcha && typeof window.grecaptcha.ready === "function") {
      setSkripSiap(true);
      return;
    }

    const interval = window.setInterval(() => {
      if (window.grecaptcha && typeof window.grecaptcha.ready === "function") {
        setSkripSiap(true);
        window.clearInterval(interval);
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (skripSiap) {
      inisialisasiWidget();
    }
  }, [skripSiap, inisialisasiWidget]);

  useEffect(() => {
    if (resetCounter === 0) return;
    if (widgetIdRef.current !== null && window.grecaptcha) {
      window.grecaptcha.reset(widgetIdRef.current);
      onTokenChange("");
    }
  }, [resetCounter, onTokenChange]);

  if (!siteKey) {
    return (
      <p className="catatan-formulir penuh">
        reCAPTCHA belum aktif (NEXT_PUBLIC_RECAPTCHA_SITE_KEY belum diisi).
      </p>
    );
  }

  return (
    <div className="penuh recaptcha-wadah">
      <Script
        id="google-recaptcha-v2"
        src="https://www.google.com/recaptcha/api.js?render=explicit&hl=id"
        strategy="afterInteractive"
        onLoad={() => setSkripSiap(true)}
      />
      <div ref={wadahRef} />
    </div>
  );
}
