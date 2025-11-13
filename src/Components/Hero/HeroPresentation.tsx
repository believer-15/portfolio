import { motion } from "framer-motion";
import { heroContainer, fadeInUp } from "../../utils/animations";
import { PERSONAL_INFO } from "../../data/constants";
import dev from "../../assets/dev.png";

interface HeroPresentationProps {
  displayText: string;
}

const HeroPresentation: React.FC<HeroPresentationProps> = ({ displayText }) => {
  return (
    <main id="hero" className="max-w-7xl mx-auto z-1 w-[95%] lg:w-full">
      <motion.div
        className="w-full flex flex-col md:flex-row items-center justify-center md:justify-around px-4 pt-30 pb-20 lg:pt-50 lg:pb-35"
        variants={heroContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center md:text-left flex flex-col items-center md:items-start">
          <motion.p
            className="text-[20px] md:text-[24px] font-normal tracking-[2px] md:tracking-[3.12px] bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text text-transparent font-[Inika]"
            variants={fadeInUp}
          >
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="text-white"
            >
              |
            </motion.span>
          </motion.p>

          <motion.h1
            className="bg-[url('/Ellipse.svg')] text-white font-[Inika] text-[28px] md:text-[36px] font-normal leading-normal tracking-[3px] md:tracking-[4.68px] w-[90%] md:w-[410px]"
            variants={fadeInUp}
          >
            I'm {PERSONAL_INFO.name} <br className="md:hidden" />{" "}
            {PERSONAL_INFO.title}
          </motion.h1>

          <br />

          <motion.p
            className="text-white font-[IBM Plex Serif] text-[14px] md:text-[16px] font-normal leading-normal tracking-[1.5px] md:tracking-[2.08px] w-[90%] md:w-[507px]"
            variants={fadeInUp}
          >
            Possesses strong technical expertise in front-end and back-end
            development, coupled with excellent problem-solving and
            communication skills.
          </motion.p>

          <motion.div
            className="mt-8 flex gap-4"
            variants={fadeInUp}
          >
            <motion.a
              href="/CV.pdf"
              download="Ujjwal_Sinha_CV.pdf"
              className="group relative inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#3262F2] to-[#5B26D4] text-white font-medium rounded-full overflow-hidden hover:from-[#2651E1] hover:to-[#4A15C3] transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-blue-500/50"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                />
              </svg>
              <span>Download CV</span>
              
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="mt-6 md:mt-0"
          variants={fadeInUp}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.img
            src={dev}
            alt="devImage"
            className="w-[250px] h-[220px] md:w-[299px] md:h-[258px]"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </motion.div>
    </main>
  );
};

export default HeroPresentation;
