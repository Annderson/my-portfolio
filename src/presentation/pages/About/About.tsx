import { useAbout } from './About.hook';
import * as S from './About.styles';
import { TitleAbout } from './components';

const About = () => {
  const { localesAbout } = useAbout();
  return (
    <S.Root>
      <TitleAbout text={localesAbout.title} />
      <S.DescriptionContainer>
        {localesAbout.bio.map((text) => (
          <S.Description>{text}</S.Description>
        ))}
      </S.DescriptionContainer>
    </S.Root>
  );
};

export default About;
