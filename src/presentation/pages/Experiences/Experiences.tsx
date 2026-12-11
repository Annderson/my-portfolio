import { LuBriefcaseBusiness } from 'react-icons/lu';

import * as S from './Experiences.styles';
import { Timeline } from './components';
import { useExperiences } from './Experiences.hook';

const Experiences = () => {
  const { localesExperiences } = useExperiences();

  return (
    <S.Root>
      <S.Header>
        <LuBriefcaseBusiness size={32} />
        <S.Title>{localesExperiences.title}</S.Title>
        <S.Subtitle>{localesExperiences.subtitle}</S.Subtitle>
      </S.Header>

      <S.TimelineContainer>
        <Timeline
          items={localesExperiences.items}
          impactLabel={localesExperiences.impactLabel}
        />
      </S.TimelineContainer>
    </S.Root>
  );
};

export default Experiences;
