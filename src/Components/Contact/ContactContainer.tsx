import { useContactForm } from "../../hooks/useContactForm";
import ContactPresentation from "./ContactPresentation";

const ContactContainer: React.FC = () => {
  const {
    formData,
    errors,
    isSubmitting,
    submitSuccess,
    handleInputChange,
    handleSubmit,
    handleCloseSuccess,
  } = useContactForm();

  return (
    <ContactPresentation
      formData={formData}
      errors={errors}
      isSubmitting={isSubmitting}
      submitSuccess={submitSuccess}
      onInputChange={handleInputChange}
      onSubmit={handleSubmit}
      onCloseSuccess={handleCloseSuccess}
    />
  );
};

export default ContactContainer;
