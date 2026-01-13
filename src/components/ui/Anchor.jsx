import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

const Anchor = ({
  to,
  href,
  external = false,
  className,
  children,
  ...props
}) => {
  const base =
    "inline-flex items-center gap-2 font-semibold hover:text-brand-600 hoverEffect";

  // React Router Link
  if (to) {
    return (
      <Link to={to} className={cn(base, className)} {...props}>
        {children}
      </Link>
    );
  }

  // External link
  if (href) {
    return (
      <a
        href={href}
        className={cn(base, className)}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <span className={cn(base, className)} {...props}>
      {children}
    </span>
  );
};

export default Anchor;
