import { useMemo } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const normalizeWhatsAppNumber = (dialCode, phone) => {
  // dialCode: "+56" / "56" / null
  // phone: "990179584" / "9 9017 9584" / "+56 9 9017 9584" / null

  const dc = String(dialCode ?? "")
    .replace(/[^\d+]/g, "")
    .replace(/^00/, "+"); // por si viene 0056

  const phoneDigits = String(phone ?? "").replace(/\D/g, "");

  // Caso: phone ya viene con +56... o 56...
  // Si el phone ya contiene el dial code al inicio, lo dejamos “plano”
  const dcDigits = dc.replace(/\D/g, "");
  let fullDigits = phoneDigits;

  if (dcDigits && phoneDigits.startsWith(dcDigits)) {
    fullDigits = phoneDigits; // ya viene incorporado
  } else if (dcDigits) {
    fullDigits = `${dcDigits}${phoneDigits}`;
  }

  // Validación mínima: al menos 8 dígitos (Chile suele 9 + prefijo país)
  if (!fullDigits || fullDigits.length < 8) return "";

  return fullDigits; // para wa.me debe ser solo dígitos
};

const buildWhatsAppUrl = ({ number, text }) => {
  if (!number) return "";
  const qs = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${number}${qs}`;
};

const PropertyContactCard = ({ property }) => {
  const brokerName = useMemo(() => {
    const n = property?.user?.name ?? "";
    const ln = property?.user?.lastName ?? "";
    return `${n} ${ln}`.trim() || "Corredor";
  }, [property]);

  const email = property?.user?.session?.email ?? "";

  const dialCode = property?.user?.dialCode?.dialCode ?? ""; // "+56"
  const phone = property?.user?.phone ?? ""; // "990179584"

  const waNumber = useMemo(
    () => normalizeWhatsAppNumber(dialCode, phone),
    [dialCode, phone]
  );

  const waText = useMemo(() => {
    const title = property?.propertyTitle ?? "una propiedad";
    const op = property?.typeOfOperationId
      ? ` (${property.typeOfOperationId})`
      : "";
    const id = property?.id ? ` #${property.id}` : "";
    const link = property?.externalLink ?? "";
    return `Hola ${brokerName}, estoy interesado/a en ${title}${op}${id}.${
      link ? ` Link: ${link}` : ""
    }`;
  }, [brokerName, property]);

  const waUrl = useMemo(
    () => buildWhatsAppUrl({ number: waNumber, text: waText }),
    [waNumber, waText]
  );

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h3 className="text-base font-extrabold text-zinc-900">
        Contacta al corredor
      </h3>

      <div className="mt-4">
        <p className="text-sm font-bold text-zinc-900">{brokerName}</p>

        {email ? (
          <p className="mt-1 text-sm font-semibold text-zinc-600">{email}</p>
        ) : (
          <p className="mt-1 text-sm text-zinc-500">Sin email disponible</p>
        )}

        {waNumber ? (
          <p className="mt-1 text-sm font-semibold text-zinc-600">
            WhatsApp: +{waNumber}
          </p>
        ) : (
          <p className="mt-1 text-sm text-zinc-500">Sin WhatsApp disponible</p>
        )}
      </div>

      <div className="mt-5 space-y-3">
        {email ? (
          <a
            href={`mailto:${email}?subject=${encodeURIComponent(
              `Consulta por propiedad ${property?.id ?? ""}`
            )}`}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-500/10 px-6 text-sm font-extrabold text-blue-600 transition hover:bg-blue-500/20"
          >
            <FiMail className="text-lg" />
            Enviar correo
          </a>
        ) : null}

        {waUrl ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-green-600 px-6 text-sm font-extrabold text-white transition hover:bg-green-700"
            title="Abrir conversación en WhatsApp Web"
          >
            <FaWhatsapp className="text-lg" />
            WhatsApp
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-zinc-100 px-6 text-sm font-extrabold text-zinc-500"
            title="WhatsApp requiere número del corredor."
          >
            <FaWhatsapp className="text-lg" />
            WhatsApp (no disponible)
          </button>
        )}
      </div>
    </div>
  );
};

export default PropertyContactCard;
