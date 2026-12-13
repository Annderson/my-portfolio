import { LuBriefcaseBusiness } from 'react-icons/lu';

import * as S from './Experiences.styles';
import { Timeline } from './components';
import { useExperiences } from './Experiences.hook';

const Experiences = () => {
  const { localesExperiences } = useExperiences();

  return (
    <S.Root>
      <S.Header $index={0}>
        <S.IconBox $index={1}>
          <LuBriefcaseBusiness size={32} />
        </S.IconBox>
        <S.Title $index={2}>{localesExperiences.title}</S.Title>
        <S.Subtitle $index={3}>{localesExperiences.subtitle}</S.Subtitle>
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
