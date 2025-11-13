/* eslint-disable @typescript-eslint/no-unused-vars */
import { motion } from "framer-motion";
import { ContactFormData, ContactFormErrors } from "../../types";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import location from "../../assets/Location_logo.png";
import mailLogo from "../../assets/Mail_logo.png";
import { PERSONAL_INFO } from "../../data/constants";
import SuccessMessage from "../SuccessMessage";
import SuccessNotification from "../SuccessNotification";

interface ContactPresentationProps {
  formData: ContactFormData;
  errors: ContactFormErrors;
  isSubmitting: boolean;
  submitSuccess: boolean;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCloseSuccess: () => void;
}

const ContactPresentation: React.FC<ContactPresentationProps> = ({
  formData,
  errors,
  isSubmitting,
  submitSuccess,
  onInputChange,
  onSubmit,
  onCloseSuccess,
}) => {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto z-1 py-10 flex-shrink-0 bg-[rgba(217,217,217,0.05)] backdrop-blur-[100px] px-4 md:px-8 lg:px-[10%]"
    >
      <motion.div
        className="w-full flex flex-col gap-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Title Section */}
        <motion.div className="flex justify-center" variants={fadeInUp}>
          <p className="text-[32px] md:text-[36px] font-normal leading-normal tracking-[3.12px] bg-gradient-to-r from-[#3262F2] to-[#5B26D4] bg-clip-text text-transparent font-[Inika] flex items-center">
            Contact
            {/* <span className="hidden ml-3 w-[100px] sm:w-[200px] md:w-[286px] h-[1px] bg-white lg:inline-block"></span> */}
          </p>
        </motion.div>

        {/* Content Container */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:justify-between gap-8 lg:gap-0">
          {/* Contact Form */}
          <motion.div
            className="w-full max-w-lg p-1 shadow-lg rounded-lg order-1 lg:order-2"
            variants={fadeInUp}
          >
            <h2 className="text-2xl font-semibold text-white mb-4">
              Reach Out -------
            </h2>

            <form className="space-y-4 text-white" onSubmit={onSubmit}>
              {/* Full Name Field */}
              <div>
                <motion.input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={onInputChange}
                  className={`w-full p-3 bg-transparent placeholder-gray-400 border rounded-lg 
                    focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.fullName
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-600 focus:ring-blue-400 focus:border-blue-400"
                    }`}
                  whileFocus={{ scale: 1.02 }}
                />
                {errors.fullName && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1"
                  >
                    {errors.fullName}
                  </motion.p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <motion.input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={onInputChange}
                  className={`w-full p-3 bg-transparent placeholder-gray-400 border rounded-lg 
                    focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-600 focus:ring-blue-400 focus:border-blue-400"
                    }`}
                  whileFocus={{ scale: 1.02 }}
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <motion.input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={onInputChange}
                  className={`w-full p-3 bg-transparent placeholder-gray-400 border rounded-lg 
                    focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.phone
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-600 focus:ring-blue-400 focus:border-blue-400"
                    }`}
                  whileFocus={{ scale: 1.02 }}
                />
                {errors.phone && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1"
                  >
                    {errors.phone}
                  </motion.p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <motion.textarea
                  name="message"
                  placeholder="Your Message (Optional)"
                  rows={4}
                  value={formData.message}
                  onChange={onInputChange}
                  className={`w-full p-3 bg-transparent placeholder-gray-400 border rounded-lg 
                    focus:outline-none focus:ring-2 transition-all duration-200 resize-none ${
                      errors.message
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-600 focus:ring-blue-400 focus:border-blue-400"
                    }`}
                  whileFocus={{ scale: 1.02 }}
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1"
                  >
                    {errors.message}
                  </motion.p>
                )}
              </div>

              {/* Network Error Display */}
              {errors.network && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg"
                >
                  <p className="text-red-400 text-sm">{errors.network}</p>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-white p-3 rounded-lg transition-all duration-200 
                  bg-gradient-to-r from-[#3262F2] to-[#5B26D4] 
                  hover:from-[#2651E1] hover:to-[#4A15C3] 
                  disabled:opacity-50 disabled:cursor-not-allowed
                  flex items-center justify-center gap-2"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    Sending...
                  </>
                ) : (
                  "Submit"
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="flex flex-col items-center lg:items-start gap-5 text-white order-2 lg:order-1"
            variants={fadeInUp}
          >
            <p className="text-white font-[Inika] text-2xl font-normal tracking-[3.12px]">
              Connect with me
            </p>
            <div className="flex flex-col gap-5">
              <motion.div
                className="flex items-center gap-2"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.img
                  src={location}
                  alt="location"
                  className="w-10 h-10"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
                <p className="text-base md:text-lg">{PERSONAL_INFO.location}</p>
              </motion.div>
              <motion.div
                className="flex items-center gap-2"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.img
                  src={mailLogo}
                  alt="email"
                  className="w-10 h-10"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                />
                <p className="text-base md:text-lg break-all">
                  {PERSONAL_INFO.email}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Success Message Modal */}
      <SuccessMessage
        isVisible={submitSuccess}
        onClose={onCloseSuccess}
        title="Message Sent Successfully! 🎉"
        message="Thank you for reaching out! I'll get back to you as soon as possible. Your message means a lot to me!"
      />

      {/* Alternative: Success Notification (uncomment to use instead of modal)
      <SuccessNotification
        isVisible={submitSuccess}
        onClose={onCloseSuccess}
        title="Message Sent!"
        message="Thanks! I'll respond soon."
        duration={4000}
        position="top-right"
      />
      */}
    </section>
  );
};

export default ContactPresentation;
