import type { Profile } from '@/domain/entities/Profile';

import * as S from './LanguagesSection.styles';

interface LanguagesSectionProps {
  profile: Profile;
}

export function LanguagesSection({ profile }: LanguagesSectionProps) {
  return (
    <S.Card data-languages-card aria-labelledby="languages-section-title">
      <S.Title id="languages-section-title">{profile.languages.title}</S.Title>
      <S.LanguageList>
        {profile.languages.items.map(({ name, level }) => (
          <S.LanguageItem key={name}>
            <S.LanguageName>{name}</S.LanguageName>
            <S.LanguageLevel>{profile.languages.levelLabels[level]}</S.LanguageLevel>
          </S.LanguageItem>
        ))}
      </S.LanguageList>
    </S.Card>
  );
}
