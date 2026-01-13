import { useMemo, useState } from "react";

const PropertyShareActions = ({ property }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    // prioriza externalLink del backend; si no, usa URL actual
    return property?.externalLink || window.location.href;
  }, [property]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // fallback minimalista
      window.prompt("Copia la URL:", shareUrl);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={onCopy}
        className="h-11 cursor-pointer rounded-full bg-zinc-100 px-5 text-sm font-extrabold text-zinc-700 transition hover:bg-zinc-200"
      >
        {copied ? "Copiada" : "Copiar URL"}
      </button>

      {property?.externalLink ? (
        <a
          href={property.externalLink}
          target="_blank"
          rel="noreferrer"
          className="h-11 inline-flex items-center rounded-full border border-zinc-200 px-5 text-sm font-extrabold transition bg-sky-500 hover:bg-sky-600 text-white"
        >
          Ver en Procanje
        </a>
      ) : null}
    </div>
  );
};

export default PropertyShareActions;
