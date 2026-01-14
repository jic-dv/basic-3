import PropTypes from "prop-types";
import { useMemo } from "react";
import { FaWhatsapp } from "react-icons/fa";

/**
 * IMPORTANTE: phone debe venir SOLO con dígitos, sin "+" y sin espacios.
 * Ej: "+56912345678" -> "56912345678"
 */
const WhatsAppFloatingButton = ({
  phone,
  message = "Hola, me gustaría recibir más información.",
  bottom = 20,
  left = 20,
  zIndex = 50,
  className = "",
}) => {
  const whatsappUrl = useMemo(() => {
    const normalized = String(phone ?? "").replace(/\D/g, ""); // aseguramos solo dígitos
    const text = encodeURIComponent(message ?? "");
    return `https://wa.me/${normalized}${text ? `?text=${text}` : ""}`;
  }, [phone, message]);

  const isValid = useMemo(() => {
    const normalized = String(phone ?? "").replace(/\D/g, "");
    // Validación mínima: 8 a 15 dígitos (rango típico E.164 sin "+")
    return normalized.length >= 8 && normalized.length <= 15;
  }, [phone]);

  if (!phone || !isValid) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp"
      className={[
        "fixed inline-flex h-14 w-14 items-center justify-center",
        "rounded-full shadow-xl",
        "bg-[#25D366] text-white",
        "transition-all duration-300",
        "hover:-translate-y-0.5 hover:shadow-2xl",
        "focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30 focus-visible:ring-offset-2",
        className,
      ].join(" ")}
      style={{ bottom, left, zIndex }}
    >
      <FaWhatsapp className="h-7 w-7" />
      {/* Glow sutil */}
      <span className="pointer-events-none absolute -inset-2 rounded-full bg-[#25D366]/25 blur-xl" />
    </a>
  );
};

WhatsAppFloatingButton.propTypes = {
  /**
   * Teléfono SOLO con dígitos, sin "+".
   * Ej: "+56912345678" => "56912345678"
   */
  phone: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  message: PropTypes.string,
  bottom: PropTypes.number,
  left: PropTypes.number,
  zIndex: PropTypes.number,
  className: PropTypes.string,
};

export default WhatsAppFloatingButton;
