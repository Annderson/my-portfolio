import type { Profile } from '@/domain/entities/Profile';

import * as S from './EducationSection.styles';

interface EducationSectionProps {
  profile: Profile;
}

export function EducationSection({ profile }: EducationSectionProps) {
  const { education } = profile;

  return (
    <S.EducationBlock data-education-card aria-labelledby="education-section-title">
      <S.Title id="education-section-title">{education.title}</S.Title>
      <S.University>{education.university}</S.University>
      <S.Detail>{education.faculty}</S.Detail>
      <S.Detail>{education.degree}</S.Detail>
      <S.Completion>{education.completion}</S.Completion>
    </S.EducationBlock>
  );
}
