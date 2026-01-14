import { NavLink } from "react-router-dom";

const NavItem = ({ to, label, icon: Icon, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "relative flex items-center px-5 py-2 text-sm font-semibold border hover:border-zinc-100/40 hover:bg-white/20 border-zinc-50/10 rounded-full text-white hover:text-white transition-colors",
          "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full",
          "after:origin-left after:scale-x-0  after:transition-transform after:duration-200 after:ease-out",
          isActive
            ? "text-white bg-white/30 border border-zinc-100/40 rounded-full after:scale-x-100"
            : "",
        ].join(" ")
      }
    >
      {Icon && <Icon className="h-4 w-4 shrink-0 mr-1.5 text-brand-400" />}
      {label}
    </NavLink>
  );
};

export default NavItem;
