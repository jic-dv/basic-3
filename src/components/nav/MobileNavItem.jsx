import { NavLink } from "react-router-dom";

const MobileNavItem = ({ to, label, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "relative w-full px-4 py-3 text-left text-base font-semibold transition-colors",
          isActive ? "text-zinc-900" : "text-zinc-800 hover:text-zinc-900",
          "after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-0.5 after:rounded-full",
          "after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out",
          "after:bg-brand-500 hover:after:scale-x-100",
          isActive ? "after:scale-x-100" : "",
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
};

export default MobileNavItem;
