import { useNavigation } from "../../hooks/useNavigation";
import NavbarPresentation from "./NavbarPresentation";

const NavbarContainer: React.FC = () => {
  const { activeSection, scrolled, navItems, scrollToSection } =
    useNavigation();

  const handleSectionClick = (sectionId: string) => {
    scrollToSection(sectionId);
  };

  const handleLogoClick = () => {
    scrollToSection("hero");
  };

  return (
    <NavbarPresentation
      activeSection={activeSection}
      scrolled={scrolled}
      navItems={navItems}
      onSectionClick={handleSectionClick}
      onLogoClick={handleLogoClick}
    />
  );
};

export default NavbarContainer;
