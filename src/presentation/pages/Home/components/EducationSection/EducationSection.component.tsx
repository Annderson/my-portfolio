import type { EducationInformation } from '@/domain/entities/Translations';

import * as S from './EducationSection.styles';

interface EducationSectionProps {
  education: EducationInformation;
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <S.Section aria-labelledby="education-section-title">
      <S.Title id="education-section-title">{education.title}</S.Title>
      <S.University>{education.university}</S.University>
      <S.Detail>{education.faculty}</S.Detail>
      <S.Detail>{education.degree}</S.Detail>
      <S.Completion>{education.completion}</S.Completion>
    </S.Section>
  );
}
