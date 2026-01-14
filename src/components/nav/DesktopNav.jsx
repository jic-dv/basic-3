import navigation from "../../data/navigation-data/navigation-data-01";
import NavItem from "./NavItem";

const DesktopNav = () => {
  return (
    <nav className="hidden items-center gap-3 md:flex">
      {navigation.map((item) => (
        <NavItem
          key={item.to}
          to={item.to}
          label={item.label}
          icon={item.icon}
        />
      ))}
    </nav>
  );
};

export default DesktopNav;
