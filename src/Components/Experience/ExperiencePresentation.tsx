import { motion } from "framer-motion";
import { Experience } from "../../types";
import { fadeInUp, staggerContainer } from "../../utils/animations";

interface ExperiencePresentationProps {
  experiences: Experience[];
}

const ExperiencePresentation: React.FC<ExperiencePresentationProps> = ({
  experiences,
}) => {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto z-1 pt-10 pb-10 flex-shrink-0 bg-[rgba(217,217,217,0.05)] backdrop-blur-[100px] px-4 md:px-8 lg:px-[10%]"
    >
      <motion.div
        className="w-full flex flex-col gap-4 relative"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          className="flex justify-center lg:justify-around"
          variants={fadeInUp}
        >
          <p className="text-[32px] md:text-[36px] font-normal leading-normal tracking-[3.12px] bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text text-transparent font-[Inika] flex items-center">
            Experience
            {/* <span className="hidden lg:inline-block ml-3 w-[100px] sm:w-[200px] md:w-[286px] h-[1px] bg-white"></span> */}
          </p>
        </motion.div>

        <div className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 text-white">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="relative border-2 border-amber-50/30 rounded-2xl p-6 lg:p-8 group cursor-pointer hover:border-blue-400/60 transition-all duration-200 bg-gradient-to-br from-[rgba(50,98,242,0.05)] to-[rgba(91,38,212,0.05)] hover:from-[rgba(50,98,242,0.1)] hover:to-[rgba(91,38,212,0.1)] hover:scale-[1.02]"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: exp.delay }}
            >
              {/* Badge for current position */}
              {exp.duration.toLowerCase().includes('present') && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#3262F2] to-[#5B26D4] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Current
                </div>
              )}
              
              <div className="space-y-3">
                <strong className="text-lg md:text-xl block font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#3262F2] group-hover:to-[#5B26D4] group-hover:bg-clip-text transition-all duration-200">
                  {exp.title}
                </strong>
                
                <p className="text-base md:text-lg text-gray-300 font-medium transition-opacity duration-200 group-hover:opacity-100">
                  {exp.company}
                </p>
                
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-400 pt-2">
                  <svg 
                    className="w-4 h-4" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" 
                    />
                  </svg>
                  <span>{exp.duration}</span>
                </div>
              </div>
              
              {/* Decorative gradient line */}
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#3262F2] to-[#5B26D4] rounded-b-xl w-0 group-hover:w-full transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ExperiencePresentation;
