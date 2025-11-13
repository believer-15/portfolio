import { motion } from "framer-motion";
import { fadeInUp, scaleIn, staggerContainer } from "../../utils/animations";
import { PERSONAL_INFO } from "../../data/constants";
import img from "../../assets/img.png";

const AboutPresentation: React.FC = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto z-1 pt-10 pb-10 flex-shrink-0 bg-[rgba(217,217,217,0.05)] backdrop-blur-[100px] px-4"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* About Me header */}
        <motion.div
          className="flex justify-center lg:justify-around mb-5"
          variants={fadeInUp}
        >
          <p className="text-[32px] md:text-[36px] font-normal leading-normal tracking-[3.12px] bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text text-transparent font-[Inika] flex items-center">
            About Me
            {/* <span className="hidden lg:inline-block ml-3 w-[286px] h-[1px] bg-white"></span> */}
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center lg:justify-around w-full">
          {/* Image: order-1 on mobile, order-2 on desktop */}
          <motion.div
            className="order-1 lg:order-2 flex items-center w-[180px] h-[180px] flex-shrink-0 rounded-full bg-[rgba(50,98,242,0.26)] border-[3px] border-black"
            variants={scaleIn}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 20px 40px rgba(50, 98, 242, 0.3)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.img
              src={img}
              alt="Ujjwal Sinha"
              className="w-full h-full rounded-full object-cover"
              whileHover={{ scale: 1.05 }}
            />
          </motion.div>

          {/* Content: order-2 on mobile, order-1 on desktop */}
          <motion.div
            className="order-2 lg:order-1 text-white text-[15.5px] font-normal leading-normal font-['IBM Plex Serif'] max-w-lg lg:max-w-[619px] mt-6 lg:mt-0"
            variants={fadeInUp}
          >
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {PERSONAL_INFO.description}
            </motion.p>
            <br />
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {PERSONAL_INFO.passion}
            </motion.p>
            <br />
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {PERSONAL_INFO.involvement}
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutPresentation;
