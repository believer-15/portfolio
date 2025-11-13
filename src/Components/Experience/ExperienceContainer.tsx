import { EXPERIENCES } from "../../data/constants";
import ExperiencePresentation from "./ExperiencePresentation";

const ExperienceContainer: React.FC = () => {
  return <ExperiencePresentation experiences={EXPERIENCES} />;
};

export default ExperienceContainer;
