const formatPrice = (currencyId, value) => {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const num = Number(value);
  if (Number.isNaN(num)) {
    return `${currencyId ?? ""} ${value}`.trim();
  }

  // UF: permite decimales
  if (currencyId === "UF") {
    const hasDecimals = !Number.isInteger(num);

    const formatted = num.toLocaleString("es-CL", {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    });

    return `UF ${formatted}`;
  }

  // CLP: sin decimales, separador de miles
  if (currencyId === "CLP") {
    const formatted = Math.round(num).toLocaleString("es-CL");
    return `$ ${formatted}`;
  }

  // Fallback genérico
  return `${currencyId ?? ""} ${num.toLocaleString("es-CL")}`.trim();
};

export { formatPrice };
