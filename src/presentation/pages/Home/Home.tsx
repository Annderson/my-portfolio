import { PresentationSection, ProfileDetailsSection, ResumeDownloadSection, SoftSkillsSection, TechStack, TechStackMarquee } from './components';
import { stacks } from './Home.helper';

import * as S from './Home.styles';
import { useHome } from './Home.hook';
import { HomeSection } from './HomeSection.component';

const Home = () => {
  const { language, profile, localesExperiences, localesContact, presentation, softSkills } = useHome();

  return (
    <S.Root>
      <HomeSection>
        <PresentationSection
          profile={profile}
          welcomeMessage={presentation.welcome}
          introduction={presentation.introduction}
        />
      </HomeSection>
      <TechStackMarquee />
      <HomeSection>
        <SoftSkillsSection content={softSkills} />
      </HomeSection>
      <TechStackMarquee />
      <HomeSection>
        <TechStack stack={profile.stack} />
      </HomeSection>
      <TechStackMarquee />
      <HomeSection>
        <ProfileDetailsSection profile={profile} />
      </HomeSection>
      <TechStackMarquee />
      <HomeSection>
        <ResumeDownloadSection
          profile={profile}
          experiences={localesExperiences}
          contact={localesContact}
          language={language}
          technologies={stacks.map(({ name, level }) => ({ name, level }))}
        />
      </HomeSection>
    </S.Root>
  );
};

export default Home;
