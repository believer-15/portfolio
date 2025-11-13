import { useTypingAnimation } from "../../hooks/useTypingAnimation";
import { PERSONAL_INFO } from "../../data/constants";
import HeroPresentation from "./HeroPresentation";

const HeroContainer: React.FC = () => {
  const { displayText } = useTypingAnimation(PERSONAL_INFO.greeting);

  return <HeroPresentation displayText={displayText} />;
};

export default HeroContainer;
