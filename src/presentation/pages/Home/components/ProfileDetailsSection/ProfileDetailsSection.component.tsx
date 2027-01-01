import type { Profile } from '@/domain/entities/Profile';
import { EducationSection } from '../EducationSection/EducationSection.component';
import { LanguagesSection } from '../LanguagesSection/LanguagesSection.component';

import * as S from './ProfileDetailsSection.styles';

interface ProfileDetailsSectionProps {
  profile: Profile;
}

export function ProfileDetailsSection({ profile }: ProfileDetailsSectionProps) {
  return (
    <S.Layout role="group" aria-label={`${profile.education.title} / ${profile.languages.title}`}>
      <EducationSection profile={profile} />
      <LanguagesSection profile={profile} />
    </S.Layout>
  );
}
