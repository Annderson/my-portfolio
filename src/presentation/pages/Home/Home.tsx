import { EducationResumeSection, PresentationSection, SoftSkillsSection, TechStack, TechStackMarquee } from './components';
import { stacks } from './Home.helper';

import * as S from './Home.styles';
import { useHome } from './Home.hook';

const Home = () => {
  const { language, profile, localesExperiences, localesContact, presentation, softSkills } = useHome();

  return (
    <S.Root>
      <S.PageSection data-home-section>
        <PresentationSection
          profile={profile}
          welcomeMessage={presentation.welcome}
          introduction={presentation.introduction}
        />
      </S.PageSection>
      <TechStackMarquee />
      <S.PageSection data-home-section>
        <SoftSkillsSection content={softSkills} />
      </S.PageSection>
      <TechStackMarquee />
      <S.PageSection data-home-section>
        <TechStack stack={profile.stack} />
      </S.PageSection>
      <TechStackMarquee />
      <S.PageSection data-home-section>
        <EducationResumeSection
          profile={profile}
          experiences={localesExperiences}
          contact={localesContact}
          language={language}
          technologies={stacks.map(({ name, level }) => ({ name, level }))}
        />
      </S.PageSection>
    </S.Root>
  );
};

export default Home;
