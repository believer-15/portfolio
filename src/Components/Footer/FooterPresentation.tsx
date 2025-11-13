import { motion } from "framer-motion";
import { SocialLink } from "../../types";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { PERSONAL_INFO } from "../../data/constants";

interface FooterPresentationProps {
  socialLinks: SocialLink[];
}

const FooterPresentation: React.FC<FooterPresentationProps> = ({
  socialLinks,
}) => {
  return (
    <footer className="max-w-7xl mx-auto z-1 w-full p-8 md:p-12 lg:p-15">
      <motion.div
        className="w-full flex flex-col gap-6 md:gap-8 items-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Quote */}
        <motion.p
          className='text-white font-[Inika] text-2xl md:text-3xl text-center tracking-[3px] md:tracking-[4.16px] before:content-["\""] after:content-["\""]'
          variants={fadeInUp}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {PERSONAL_INFO.tagline}
        </motion.p>

        {/* Get in Touch */}
        <motion.p
          className="text-transparent bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text font-[Inika] text-xl md:text-2xl tracking-[2.5px] md:tracking-[3.12px]"
          variants={fadeInUp}
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          getInTouch();
        </motion.p>

        {/* Social Links */}
        <motion.div
          className="flex flex-col gap-6 md:gap-8 items-center w-full"
          variants={fadeInUp}
        >
          <div className="flex gap-4 md:gap-6 lg:gap-8 justify-center">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 md:w-20 md:h-20 lg:w-[90px] lg:h-[90px] flex items-center justify-center rounded-full bg-black border border-white"
                aria-label={link.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.3 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{
                  scale: 1.2,
                  rotate: 360,
                  backgroundColor: link.color,
                  borderColor: link.color,
                  boxShadow: `0 10px 30px ${link.color}40`,
                }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {link.icon}
                </motion.div>
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <motion.div
            className="flex flex-col gap-2 md:gap-3 items-center"
            variants={fadeInUp}
          >
            <motion.p
              className="text-white font-[Inika] text-lg md:text-xl lg:text-2xl tracking-[2.5px] md:tracking-[3.12px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Design & Built by {PERSONAL_INFO.name} © 2025
            </motion.p>
            <motion.p
              className="text-white font-[Inika] text-xs tracking-[1.2px] md:tracking-[1.56px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1 }}
            >
              All rights reserved
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default FooterPresentation;
