import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "../../types";
import { fadeInUp, staggerContainer } from "../../utils/animations";

interface WorkPresentationProps {
  projects: Project[];
}

const WorkPresentation: React.FC<WorkPresentationProps> = ({ projects }) => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section
      id="work"
      className="max-w-7xl mx-auto z-1 py-10 flex-shrink-0 bg-[rgba(217,217,217,0.05)] backdrop-blur-[100px] px-4 md:px-8 lg:px-[10%]"
    >
      <motion.div
        className="w-full flex flex-col gap-8 md:gap-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Title Section */}
        <motion.div className="flex justify-center" variants={fadeInUp}>
          <p className="text-[32px] md:text-[36px] font-normal leading-normal tracking-[3.12px] bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text text-transparent font-[Inika] flex items-center">
            Work
            {/* <span className="hidden ml-3 w-[100px] sm:w-[200px] md:w-[286px] h-[1px] bg-white lg:inline-block"></span> */}
          </p>
        </motion.div>

        {/* Work Items Container */}
        <div className="flex flex-col gap-8 md:gap-12 lg:gap-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`flex flex-col gap-6 border-2 border-amber-50/30 rounded-xl md:rounded-2xl p-4 md:p-6 
                hover:border-blue-400/60 hover:scale-[1.01] hover:shadow-[0_20px_40px_rgba(50,98,242,0.1)] transition-all duration-200 cursor-pointer group overflow-hidden
                ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              variants={fadeInUp}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Image Container */}
              <div className="md:w-1/2 lg:w-[60%] overflow-hidden rounded-lg relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover md:max-h-[300px] lg:max-h-[400px] transition-transform duration-300 group-hover:scale-105"
                />

                {/* Overlay with links */}
                <AnimatePresence>
                  {hoveredProject === project.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 bg-black/80 flex items-center justify-center gap-4"
                    >
                      <button className="px-4 py-2 bg-gradient-to-r from-[#3262F2] to-[#5B26D4] text-white rounded-lg hover:from-[#2651E1] hover:to-[#4A15C3] hover:scale-105 active:scale-95 transition-all duration-200">
                        Live Demo
                      </button>
                      <button className="px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-200">
                        GitHub
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Text Content */}
              <div className="md:w-1/2 lg:w-[40%] flex flex-col gap-3 md:gap-4 text-white justify-center">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">
                  {project.title}
                </h1>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={hoveredProject === project.id ? "long" : "short"}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm md:text-base leading-relaxed"
                  >
                    {hoveredProject === project.id
                      ? project.longDescription
                      : project.description}
                  </motion.p>
                </AnimatePresence>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30 hover:scale-110 hover:bg-blue-500/30 transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default WorkPresentation;
