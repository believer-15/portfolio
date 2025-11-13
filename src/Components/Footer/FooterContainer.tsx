import { SOCIAL_LINKS } from "../../data/socialLinks";
import FooterPresentation from "./FooterPresentation";

const FooterContainer: React.FC = () => {
  return <FooterPresentation socialLinks={SOCIAL_LINKS} />;
};

export default FooterContainer;
