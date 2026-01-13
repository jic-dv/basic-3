import { NavLink } from "react-router-dom";

const NavItem = ({ to, label, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "relative px-3 py-2 text-sm font-semibold text-zinc-700 hover:text-zinc-900 transition-colors",
          "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full",
          "after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:ease-out",
          "after:bg-brand-500 hover:after:scale-x-100",
          isActive ? "text-zinc-900 after:scale-x-100" : "",
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
};

export default NavItem;
