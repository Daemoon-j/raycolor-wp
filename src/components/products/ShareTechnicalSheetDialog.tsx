"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import {
  FileText,
  MessageCircle,
  Share2,
  Copy,
  Check,
  Link2,
  X,
} from "lucide-react";

import {
  buildTechnicalSheetMessage,
  buildWhatsAppUrl,
  isValidPhoneNumber,
} from "@/src/lib/whatsapp";

interface ShareTechnicalSheetDialogProps {
  productName: string;
  technicalSheetUrl: string;
  onClose: () => void;
}

type ShareMode = "contact" | "phone";

const COUNTRY_CODES = [
  { code: "52", label: "México (+52)" },
  { code: "1", label: "EE. UU. / Canadá (+1)" },
  { code: "57", label: "Colombia (+57)" },
  { code: "34", label: "España (+34)" },
  { code: "54", label: "Argentina (+54)" },
  { code: "56", label: "Chile (+56)" },
  { code: "51", label: "Perú (+51)" },
  { code: "502", label: "Guatemala (+502)" },
];

export default function ShareTechnicalSheetDialog({
  productName,
  technicalSheetUrl,
  onClose,
}: ShareTechnicalSheetDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const phoneId = useId();
  const countryId = useId();
  const modeId = useId();

  const [mode, setMode] =
    useState<ShareMode>("contact");

  const [countryCode, setCountryCode] =
    useState("52");

  const [phoneNumber, setPhoneNumber] =
    useState("");

  const [isSharing, setIsSharing] =
    useState(false);

  const [shareError, setShareError] =
    useState("");

  const [isCopied, setIsCopied] =
  useState(false);

  const [copyError, setCopyError] =
    useState("");

  /* Open native dialog */
  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  /* Reset copy confirmation */
  useEffect(() => {
    if (!isCopied) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setIsCopied(false);
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [isCopied]);

  /* WhatsApp message */
  const message = buildTechnicalSheetMessage(
    productName,
    technicalSheetUrl
  );

  const normalizedPhone =
    countryCode + phoneNumber.replace(/\D/g, "");

  const canSend =
    mode === "contact" ||
    (
      phoneNumber.trim() !== "" &&
      isValidPhoneNumber(
        countryCode,
        phoneNumber
      )
    );

  /* Copy technical sheet link */
  async function handleCopyLink() {
    setCopyError("");

    try {
      await navigator.clipboard.writeText(
        technicalSheetUrl
      );

      setIsCopied(true);
    } catch {
      setIsCopied(false);

      setCopyError(
        "No fue posible copiar el enlace. Puedes hacer clic derecho sobre el enlace de la vista previa y copiar su dirección."
      );
    }
  }

  /* Open WhatsApp */
  function handleWhatsAppShare() {
    if (!canSend) {
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(
      message,
      mode === "phone"
        ? normalizedPhone
        : undefined
    );

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    onClose();
  }

  /* Share PDF file */
  async function handleFileShare() {
    setShareError("");
    setIsSharing(true);

    try {
      if (
        !navigator.share ||
        !navigator.canShare
      ) {
        throw new Error("unsupported");
      }

      const response = await fetch(
        technicalSheetUrl
      );

      if (!response.ok) {
        throw new Error("download");
      }

      const blob = await response.blob();

      const file = new File(
        [blob],
        `${productName}-ficha-tecnica.pdf`,
        { type: "application/pdf" }
      );

      const shareData = {
        files: [file],
        title: productName,
      };

      if (!navigator.canShare(shareData)) {
        throw new Error("unsupported");
      }

      await navigator.share(shareData);

      onClose();
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return;
      }

      setShareError(
        "No fue posible compartir el archivo. Puedes compartir el enlace mediante WhatsApp."
      );
    } finally {
      setIsSharing(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-lg overflow-y-auto rounded-2xl border border-brand-brown/10 bg-white p-0 text-foreground shadow-2xl backdrop:bg-black/50 sm:max-w-xl lg:max-w-2xl"
    >
      <div className="p-5 sm:p-6 lg:p-8">

        {/* Dialog heading */}
        <div className="mb-5 flex items-center justify-between gap-4">

          <h2
            id={titleId}
            className="text-xl font-bold text-brand-brown"
          >
            Compartir ficha técnica
          </h2>

          <button
            type="button"
            aria-label="Cerrar ventana"
            onClick={onClose}
            className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-brand-brown hover:bg-brand-cream"
          >
            <X
              aria-hidden="true"
              className="size-5"
            />
          </button>

        </div>

        {/* Product information */}
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-brand-cream p-4">

          <FileText
            aria-hidden="true"
            className="size-8 shrink-0 text-brand-brown"
          />

          <div className="min-w-0">
            <p className="font-bold text-brand-brown">
              {productName}
            </p>

            <p className="mt-1 text-xs text-body-text">
              Ficha técnica · PDF
            </p>
          </div>

        </div>

        {/* Sharing method */}
        <fieldset className="mb-5 space-y-3">

          <legend className="mb-3 text-sm font-bold text-brand-brown">
            Selecciona el destinatario
          </legend>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-brand-brown/15 p-3 text-sm">

            <input
              type="radio"
              name={modeId}
              checked={mode === "contact"}
              onChange={() => setMode("contact")}
              className="size-4 accent-brand-brown"
            />

            Elegir contacto en WhatsApp
          </label>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-brand-brown/15 p-3 text-sm">

            <input
              type="radio"
              name={modeId}
              checked={mode === "phone"}
              onChange={() => setMode("phone")}
              className="size-4 accent-brand-brown"
            />

            Introducir número de teléfono
          </label>

        </fieldset>

        {/* Phone number */}
        {mode === "phone" && (
          <div className="mb-5 space-y-3">

            <div>
              <label
                htmlFor={countryId}
                className="mb-2 block text-sm font-semibold text-brand-brown"
              >
                País
              </label>

              <select
                id={countryId}
                value={countryCode}
                onChange={(event) =>
                  setCountryCode(event.target.value)
                }
                className="min-h-11 w-full rounded-lg border border-brand-brown/20 bg-white px-3 text-sm focus:outline-2 focus:outline-brand-orange"
              >
                {COUNTRY_CODES.map((country) => (
                  <option
                    key={country.code}
                    value={country.code}
                  >
                    {country.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={phoneId}
                className="mb-2 block text-sm font-semibold text-brand-brown"
              >
                Número de teléfono
              </label>

              <div className="flex overflow-hidden rounded-lg border border-brand-brown/20 focus-within:outline-2 focus-within:outline-brand-orange">

                <span className="flex items-center bg-brand-cream px-3 text-sm font-semibold text-brand-brown">
                  +{countryCode}
                </span>

                <input
                  id={phoneId}
                  type="tel"
                  inputMode="tel"
                  autoComplete="off"
                  value={phoneNumber}
                  onChange={(event) =>
                    setPhoneNumber(
                      event.target.value.replace(/\D/g, "")
                    )
                  }
                  placeholder="55 1234 5678"
                  maxLength={15 - countryCode.length}
                  className="min-h-11 min-w-0 flex-1 px-3 text-sm outline-none"
                />

              </div>

              <p className="mt-2 text-xs text-muted">
                Escribe el número sin el código internacional.
              </p>

              {phoneNumber !== "" && !canSend && (
                <p
                  role="alert"
                  className="mt-2 text-xs text-brand-red-dark"
                >
                  Introduce un número válido.
                </p>
              )}
            </div>

          </div>
        )}

        {/* Message preview */}
        <div className="mb-5 rounded-xl border border-brand-brown/5 bg-brand-cream/50 p-4 sm:p-5">

          <p className="mb-3 text-xs font-bold text-brand-brown">
            Vista previa del mensaje
          </p>

          <p className="text-sm leading-relaxed text-body-text">
            Hola, te comparto la ficha técnica de{" "}
            <span className="font-semibold text-brand-brown">
              {productName}
            </span>{" "}
            de Ray Color.
          </p>

          {/* Technical sheet link */}
          <div className="mt-4 flex items-center gap-2 border-t border-brand-brown/10 pt-3">

            <Link2
              aria-hidden="true"
              className="size-4 shrink-0 text-whatsapp"
            />

            <a
              href={technicalSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={technicalSheetUrl}
              className="min-w-0 truncate text-xs font-medium text-whatsapp-dark hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {technicalSheetUrl.replace(/^https?:\/\//, "")}
            </a>

          </div>

        </div>

        {/* WhatsApp button */}
        <button
          type="button"
          disabled={!canSend}
          onClick={handleWhatsAppShare}
          className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MessageCircle
            aria-hidden="true"
            className="size-5"
          />

          Abrir WhatsApp
        </button>

        {/* Secondary actions */}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {/* Native file sharing */}
          <button
            type="button"
            disabled={isSharing}
            onClick={handleFileShare}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-brand-brown/20 px-4 py-3 text-sm font-semibold text-brand-brown transition-colors hover:bg-brand-cream disabled:opacity-50"
          >
            <Share2
              aria-hidden="true"
              className="size-4 shrink-0"
            />

            {isSharing
              ? "Preparando archivo..."
              : "Compartir PDF"}
          </button>

          {/* Copy technical sheet link */}
          <button
            type="button"
            onClick={handleCopyLink}
            disabled={isCopied}
            className={`inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown ${
              isCopied
                ? "cursor-default border-whatsapp bg-whatsapp-light text-whatsapp-dark"
                : "border-brand-brown/20 bg-brand-cream text-brand-brown hover:bg-brand-orange/30"
            }`}
          >
            {isCopied ? (
              <Check
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            ) : (
              <Copy
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            )}

            <span aria-live="polite">
              {isCopied
                ? "¡Enlace copiado!"
                : "Copiar enlace"}
            </span>
          </button>
        </div>

        {/* Copy error */}
        {copyError && (
          <p
            role="alert"
            className="mt-3 text-xs leading-relaxed text-brand-red-dark"
          >
            {copyError}
          </p>
        )}

        {/* Sharing error */}
        {shareError && (
          <p
            role="alert"
            className="mt-3 text-xs leading-relaxed text-brand-red-dark"
          >
            {shareError}
          </p>
        )}

        {/* Privacy information */}
        <p className="mt-4 text-center text-xs leading-relaxed text-muted">
          No almacenamos el número introducido.
          El envío se confirma desde WhatsApp.
        </p>

      </div>
    </dialog>
  );
}
