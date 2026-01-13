import { FiUsers } from "react-icons/fi";
import { HiOutlineHome } from "react-icons/hi2";
import { LuBuilding2 } from "react-icons/lu";
import { RiServiceLine } from "react-icons/ri";

const navigation = [
  { to: "/", label: "Inicio", icon: HiOutlineHome },
  { to: "/propiedades", label: "Propiedades", icon: LuBuilding2 },
  { to: "/nosotros", label: "Nosotros", icon: FiUsers },
  { to: "/servicios", label: "Servicios", icon: RiServiceLine },
];

export default navigation;
