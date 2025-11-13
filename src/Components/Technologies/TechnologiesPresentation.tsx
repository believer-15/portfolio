import { motion } from "framer-motion";
import { TechCategory } from "../../types";
import { fadeInUp, staggerContainer } from "../../utils/animations";

interface TechnologiesPresentationProps {
  techStack: TechCategory[];
}

const TechnologiesPresentation: React.FC<TechnologiesPresentationProps> = ({
  techStack,
}) => {
  return (
    <section
      id="technologies"
      className="max-w-7xl mx-auto z-1 pt-10 pb-10 flex-shrink-0 bg-[rgba(217,217,217,0.05)] backdrop-blur-[100px] px-4 md:px-8 lg:px-[10%]"
    >
      <motion.div
        className="w-full flex flex-col gap-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Title */}
        <motion.div
          className="flex justify-center lg:justify-around"
          variants={fadeInUp}
        >
          <p className="text-[32px] md:text-[36px] font-normal leading-normal tracking-[3.12px] bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text text-transparent font-[Inika] flex items-center">
            Tools & Technologies
          </p>
        </motion.div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((category, index) => (
            <motion.div
              key={category.category}
              className="relative border-2 border-amber-50/30 rounded-2xl p-6 bg-gradient-to-br from-[rgba(50,98,242,0.05)] to-[rgba(91,38,212,0.05)] hover:from-[rgba(50,98,242,0.1)] hover:to-[rgba(91,38,212,0.1)] hover:border-blue-400/60 hover:scale-[1.02] transition-all duration-200 group"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-700/50">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#3262F2] group-hover:to-[#5B26D4] group-hover:bg-clip-text transition-all duration-200">
                  {category.category}
                </h3>
              </div>

              {/* Technologies List */}
              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech) => (
                  <span
                    key={tech.name}
                    className="px-3 py-1.5 text-sm text-gray-300 bg-white/5 rounded-lg border border-white/10 hover:border-blue-400/50 hover:bg-white/10 hover:text-white hover:scale-105 transition-all duration-200 cursor-default"
                  >
                    {tech.name}
                  </span>
                ))}
              </div>

              {/* Decorative gradient line */}
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#3262F2] to-[#5B26D4] rounded-b-xl w-0 group-hover:w-full transition-all duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative text */}
        <motion.p
          className="text-center text-gray-400 text-sm mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          Always learning and exploring new technologies 🚀
        </motion.p>
      </motion.div>
    </section>
  );
};

export default TechnologiesPresentation;

