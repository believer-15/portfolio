import { motion, AnimatePresence } from "framer-motion";
import { FiCheckCircle, FiX } from "react-icons/fi";
import { useEffect } from "react";

interface SuccessNotificationProps {
  isVisible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  duration?: number; // Auto-hide duration in milliseconds
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}

const SuccessNotification: React.FC<SuccessNotificationProps> = ({
  isVisible,
  onClose,
  title = "Success!",
  message = "Your message has been sent successfully.",
  duration = 5000,
  position = "top-right",
}) => {
  // Auto-hide after duration
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  const getPositionClasses = () => {
    switch (position) {
      case "top-left":
        return "top-6 left-6";
      case "bottom-left":
        return "bottom-6 left-6";
      case "bottom-right":
        return "bottom-6 right-6";
      default:
        return "top-6 right-6";
    }
  };

  const getAnimationVariants = () => {
    const isTop = position.includes("top");
    const isRight = position.includes("right");

    return {
      initial: {
        opacity: 0,
        scale: 0.8,
        x: isRight ? 100 : -100,
        y: isTop ? -100 : 100,
      },
      animate: {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
      },
      exit: {
        opacity: 0,
        scale: 0.8,
        x: isRight ? 100 : -100,
        y: isTop ? -50 : 50,
      },
    };
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          {...getAnimationVariants()}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
          className={`fixed ${getPositionClasses()} z-[9999] max-w-sm w-full mx-auto`}
        >
          <motion.div
            initial={{ borderRadius: 12 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-green-500/90 to-emerald-600/90 
              backdrop-blur-md border border-green-400/30 rounded-xl p-4
              shadow-2xl shadow-green-500/25"
          >
            {/* Progress Bar */}
            {duration > 0 && (
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: duration / 1000, ease: "linear" }}
                className="absolute top-0 left-0 h-1 bg-green-300 rounded-t-xl origin-left"
              />
            )}

            <div className="flex items-start gap-3">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                className="flex-shrink-0 mt-0.5"
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                  className="w-6 h-6 bg-white rounded-full flex items-center justify-center"
                >
                  <FiCheckCircle className="w-4 h-4 text-green-600" />
                </motion.div>
              </motion.div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <motion.h4
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-white font-semibold text-sm leading-tight"
                >
                  {title}
                </motion.h4>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-green-100 text-xs mt-1 leading-relaxed"
                >
                  {message}
                </motion.p>
              </div>

              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex-shrink-0 text-green-100 hover:text-white
                  transition-colors duration-200 p-1 rounded-full hover:bg-white/10"
              >
                <FiX className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Celebration Sparkles */}
            <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SuccessNotification;
