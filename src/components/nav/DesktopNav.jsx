import navigation from "../../data/navigation-data/navigation-data-01";
import NavItem from "./NavItem";

const DesktopNav = () => {
  return (
    <nav className="hidden items-center gap-1 md:flex">
      {navigation.map((item) => (
        <NavItem key={item.to} to={item.to} label={item.label} />
      ))}
    </nav>
  );
};

export default DesktopNav;
