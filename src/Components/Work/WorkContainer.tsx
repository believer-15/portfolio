import { PROJECTS } from "../../data/constants";
import WorkPresentation from "./WorkPresentation";

const WorkContainer: React.FC = () => {
  return <WorkPresentation projects={PROJECTS} />;
};

export default WorkContainer;
