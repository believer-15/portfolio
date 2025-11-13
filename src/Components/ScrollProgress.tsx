import { motion } from "framer-motion";
import { useScrollProgress } from "../hooks/useScrollProgress";

const ScrollProgress: React.FC = () => {
  const { scrollProgress } = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-1 bg-gray-900/50 z-[100] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: scrollProgress > 1 ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-[#3262F2] to-[#5B26D4] origin-left"
        style={{ scaleX: scrollProgress / 100 }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      />
    </motion.div>
  );
};

export default ScrollProgress;
