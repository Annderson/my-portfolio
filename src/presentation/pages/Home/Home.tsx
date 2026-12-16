import { EducationSection, PresentationSection, ResumeDownloadSection, TechStack, TechStackMarquee } from './components';
import { stacks } from './Home.helper';

import * as S from './Home.styles';
import { useHome } from './Home.hook';

const Home = () => {
  const { language, profile, localesExperiences, localesContact } = useHome();

  return (
    <S.Root>
      <PresentationSection profile={profile} />
      <TechStackMarquee />
      <TechStack stack={profile.stack} />
      <TechStackMarquee />
      <EducationSection profile={profile} />
      <ResumeDownloadSection
        profile={profile}
        experiences={localesExperiences}
        contact={localesContact}
        language={language}
        technologies={stacks.map(({ name, level }) => ({ name, level }))}
      />
    </S.Root>
  );
};

export default Home;
