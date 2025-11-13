import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { SocialLink } from "../types";
import { SOCIAL_LINKS_DATA } from "./constants";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: (
      <FaLinkedin className="text-white text-2xl lg:text-3xl transition duration-300" />
    ),
    href: SOCIAL_LINKS_DATA[0].href,
    label: SOCIAL_LINKS_DATA[0].label,
    color: SOCIAL_LINKS_DATA[0].color,
  },
  {
    icon: (
      <FaGithub className="text-white text-2xl lg:text-3xl transition duration-300" />
    ),
    href: SOCIAL_LINKS_DATA[1].href,
    label: SOCIAL_LINKS_DATA[1].label,
    color: SOCIAL_LINKS_DATA[1].color,
  },
  {
    icon: (
      <FaInstagram className="text-white text-2xl lg:text-3xl transition duration-300" />
    ),
    href: SOCIAL_LINKS_DATA[2].href,
    label: SOCIAL_LINKS_DATA[2].label,
    color: SOCIAL_LINKS_DATA[2].color,
  },
];
