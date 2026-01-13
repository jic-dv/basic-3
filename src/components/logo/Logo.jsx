import { Link } from "react-router-dom";

const Logo = ({
  src = "/images/logo/logo-andares-propiedades.png",
  alt = "Logo Andares Propiedades",
  to = "/",
  size = "md",
  className = "",
  fallback = "Logo Andares Propiedades",
}) => {
  const sizes = {
    sm: "h-8",
    md: "h-10",
    lg: "h-12",
  };

  const content = src ? (
    <img
      src={src}
      alt={alt}
      className={`block ${sizes[size]} w-auto object-contain`}
      loading="eager"
    />
  ) : (
    <div
      className={`flex items-center justify-center rounded-xl bg-brand-500 text-white font-extrabold ${sizes[size]} aspect-square`}
    >
      {fallback}
    </div>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`inline-flex items-center gap-2 ${className}`}
        aria-label={alt}
      >
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
};

export default Logo;
