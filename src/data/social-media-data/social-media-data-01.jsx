import { FaFacebook, FaLinkedin, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { GrInstagram } from "react-icons/gr";

const socialMediaData = {
  facebook: {
    title: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61585860205160",
    icon: <FaFacebook />,
  },

  instagram: {
    title: "Instagram",
    url: "https://www.instagram.com/andarespropiedades/",
    icon: <GrInstagram />,
  },

  x: {
    title: "X - Twitter",
    url: "",
    icon: <FaTwitter />,
  },

  tikTok: {
    title: "Tik Tok",
    url: "",
    icon: <FaTiktok />,
  },

  linkedIn: {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/andares-propiedades-96650516b/",
    icon: <FaLinkedin />,
  },

  youTube: {
    title: "YouTube",
    url: "https://youtube.com/@andarespropiedades?si=h-GVSDnoSbYXSmLW",
    icon: <FaYoutube />,
  },
};

export default socialMediaData;
