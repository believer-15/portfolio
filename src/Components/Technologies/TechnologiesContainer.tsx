import { TECH_STACK } from "../../data/constants";
import TechnologiesPresentation from "./TechnologiesPresentation";

const TechnologiesContainer: React.FC = () => {
  return <TechnologiesPresentation techStack={TECH_STACK} />;
};

export default TechnologiesContainer;

