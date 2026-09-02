import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

type WidgetId = string;

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "light";
      action: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => WidgetId;
  reset: (widgetId: WidgetId) => void;
  remove: (widgetId: WidgetId) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileLoader: Promise<TurnstileApi> | undefined;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileLoader) return turnstileLoader;

  turnstileLoader = new Promise<TurnstileApi>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-turnstile-script="true"]',
    );
    const script = existingScript ?? document.createElement("script");

    script.addEventListener(
      "load",
      () =>
        window.turnstile
          ? resolve(window.turnstile)
          : reject(new Error("Turnstile no expuso su API.")),
      { once: true },
    );
    script.addEventListener(
      "error",
      () => reject(new Error("No se pudo cargar Turnstile.")),
      { once: true },
    );

    if (!existingScript) {
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.turnstileScript = "true";
      document.head.appendChild(script);
    }
  });

  return turnstileLoader;
}

interface ContactFormProps {
  apiUrl?: string;
  siteKey?: string;
}

export default function ContactForm({ apiUrl, siteKey }: ContactFormProps) {
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<WidgetId | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [widgetFailed, setWidgetFailed] = useState(false);

  function resetTurnstile() {
    setTurnstileToken(null);
    if (window.turnstile && widgetIdRef.current) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }

  useEffect(() => {
    if (!siteKey || !widgetContainerRef.current) return;

    let active = true;
    loadTurnstile()
      .then((turnstile) => {
        if (!active || !widgetContainerRef.current) return;

        widgetIdRef.current = turnstile.render(widgetContainerRef.current, {
          sitekey: siteKey,
          theme: "light",
          action: "contact",
          callback: (token) => {
            if (!active) return;
            setWidgetFailed(false);
            setTurnstileToken(token);
          },
          "expired-callback": () => active && setTurnstileToken(null),
          "error-callback": () => {
            if (!active) return;
            setTurnstileToken(null);
            setWidgetFailed(true);
          },
        });
      })
      .catch(() => active && setWidgetFailed(true));

    return () => {
      active = false;
      if (window.turnstile && widgetIdRef.current) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    if (!turnstileToken) {
      toast.error("Completa la verificación humana (Turnstile).");
      return;
    }
    if (!apiUrl) {
      toast.error("El formulario no tiene configurado su endpoint de contacto.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = {
      full_name: String(formData.get("full_name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
      "cf-turnstile-response": turnstileToken,
    };

    setIsSubmitting(true);
    try {
      const response = await fetch(`${apiUrl.replace(/\/$/, "")}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        toast.error(
          "No se pudo enviar el mensaje. Verifica los datos e intenta de nuevo.",
        );
        return;
      }

      toast.success("¡Mensaje enviado!");
      form.reset();
    } catch (error) {
      console.error(error);
      toast.error("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      resetTurnstile();
      setIsSubmitting(false);
    }
  }

  const verificationAvailable = Boolean(siteKey) && !widgetFailed;

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="full_name">Nombres y apellidos</label>
        <input id="full_name" name="full_name" required type="text" />
      </div>
      <div className="field">
        <label htmlFor="email">Correo electrónico</label>
        <input id="email" name="email" required type="email" />
      </div>
      <div className="field">
        <label htmlFor="message">Mensaje</label>
        <textarea name="message" id="message" required />
      </div>
      <div className="field verification-field">
        {siteKey ? <div ref={widgetContainerRef} /> : null}
        {!verificationAvailable ? (
          <p className="verification-unavailable" role="status">
            El formulario está temporalmente fuera de servicio porque la
            verificación no está disponible.
          </p>
        ) : null}
      </div>
      <div className="form-actions">
        <button
          id="submitBtn"
          className="command-button"
          disabled={!turnstileToken || isSubmitting || !verificationAvailable}
          type="submit"
        >
          {isSubmitting ? "Enviando…" : "Enviar mensaje"}
        </button>
      </div>
      {isSubmitting ? (
        <div role="status" className="spinner">
          <svg aria-hidden="true" viewBox="0 0 100 101" fill="none">
            <path
              d="M100 50.59A50 50 0 1 1 50 .59a50 50 0 0 1 50 50ZM9.08 50.59A40.92 40.92 0 1 0 50 9.67 40.92 40.92 0 0 0 9.08 50.59Z"
              fill="currentColor"
              opacity=".25"
            />
            <path
              d="M93.97 39.04a5 5 0 0 0 3.04-5.55A50 50 0 0 0 44.05.11a5 5 0 0 0 1.52 9.9 40.92 40.92 0 0 1 48.4 29.03Z"
              fill="currentColor"
            />
          </svg>
          <span className="sr-only">Enviando mensaje…</span>
        </div>
      ) : null}
    </form>
  );
}
