import { useAbout } from './About.hook';
import * as S from './About.styles';
import { TitleAbout } from './components';

const About = () => {
  const { localesAbout } = useAbout();
  return (
    <S.Root>
      <TitleAbout text={localesAbout.title} />
      <S.DescriptionContainer>
        {localesAbout.bio.map((text, index) => (
          <S.Description
            key={text}
            $index={index}
            $direction={index % 2 === 0 ? 'right' : 'left'}
          >
            {text}
          </S.Description>
        ))}
      </S.DescriptionContainer>
    </S.Root>
  );
};

export default About;
