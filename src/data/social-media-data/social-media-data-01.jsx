import { FaFacebook, FaLinkedin, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { GrInstagram } from "react-icons/gr";

const socialMediaData = {
  facebook: {
    title: "Facebook",
    url: "#",
    icon: <FaFacebook />,
  },

  instagram: {
    title: "Instagram",
    url: "#",
    icon: <GrInstagram />,
  },

  x: {
    title: "X - Twitter",
    url: "#",
    icon: <FaTwitter />,
  },

  tikTok: {
    title: "Tik Tok",
    url: "",
    icon: <FaTiktok />,
  },

  linkedIn: {
    title: "LinkedIn",
    url: "#",

    icon: <FaLinkedin />,
  },

  youTube: {
    title: "YouTube",
    url: "#",
    icon: <FaYoutube />,
  },
};

export default socialMediaData;
