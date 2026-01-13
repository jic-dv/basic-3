import { NavLink } from "react-router-dom";
import { cn } from "../../utils/cn";

const NavLinkItem = ({ to, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "rounded-lg px-3 py-2 text-sm font-semibold hoverEffect",
          isActive
            ? "bg-brand-500 text-red-500"
            : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
        )
      }
    >
      {label}
    </NavLink>
  );
};

export default NavLinkItem;
