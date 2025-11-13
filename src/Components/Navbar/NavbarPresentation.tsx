import { motion } from "framer-motion";
import { NavigationItem } from "../../types";

interface NavbarPresentationProps {
  activeSection: string;
  scrolled: boolean;
  navItems: NavigationItem[];
  onSectionClick: (sectionId: string) => void;
  onLogoClick: () => void;
}

const NavbarPresentation: React.FC<NavbarPresentationProps> = ({
  activeSection,
  scrolled,
  navItems,
  onSectionClick,
  onLogoClick,
}) => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-7xl fixed top-4 mx-auto inset-x-0 z-50 w-[95%] lg:w-full"
    >
      {/* Desktop Navigation */}
      <div className="hidden lg:block w-full">
        <motion.div
          className={`w-full flex relative justify-between px-4 rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-white/10 backdrop-blur-md border border-white/20 shadow-lg shadow-black/25"
              : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <div className="flex flex-row gap-1 items-center">
            <button
              onClick={onLogoClick}
              className="font-normal flex space-x-2 items-center text-lg text-black px-2 py-1 relative z-20 transition-all duration-200 hover:scale-105"
            >
              <div className="relative flex text-white">
                <span className="object-contain filter opacity-90">
                  Ujjwal Sinha
                </span>
              </div>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-10">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => onSectionClick(item.id)}
                  className={`text-white transition-all duration-200 relative ${
                    isActive ? "text-blue-400" : "hover:text-blue-300"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3262F2] to-[#5B26D4]"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="flex items-center">
            <motion.button
              onClick={() => onSectionClick("contact")}
              className="bg-gradient-to-r from-[#3262F2] to-[#5B26D4] relative
                hover:from-[#2651E1] hover:to-[#4A15C3] border border-transparent
                text-white text-sm md:text-sm transition-all
                font-medium duration-200 rounded-full 
                px-4 py-2 flex items-center justify-center 
                shadow-[0px_-1px_0px_0px_#FFFFFF40_inset,_0px_1px_0px_0px_#FFFFFF40_inset] 
                z-[100] pointer-events-auto cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Navigation */}
      <div className="flex h-full w-full items-center lg:hidden">
        <motion.div
          className={`flex justify-between items-center w-full rounded-full px-2.5 py-2 transition-all duration-300 ${
            scrolled
              ? "bg-white/10 backdrop-blur-md border border-white/20 shadow-lg shadow-black/25"
              : "bg-[#171717]"
          }`}
        >
          <button
            onClick={onLogoClick}
            className="font-normal flex space-x-2 items-center text-lg text-black px-2 relative z-20 transition-all duration-200"
          >
            <div className="relative flex flex-col text-white">
              <span className="object-contain filter opacity-90">
                Ujjwal Sinha
              </span>
            </div>
          </button>
          <motion.button
            onClick={() => onSectionClick("contact")}
            className="z-10 bg-gradient-to-r from-[#3262F2] to-[#5B26D4] relative 
              hover:from-[#2651E1] hover:to-[#4A15C3] 
              border border-transparent text-white md:text-sm 
              transition-all font-medium duration-200 rounded-full 
              px-4 py-2 flex items-center justify-center 
              shadow-[0px_-1px_0px_0px_#FFFFFF40_inset,_0px_1px_0px_0px_#FFFFFF40_inset] text-xs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.button>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default NavbarPresentation;
