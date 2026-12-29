import type { ProfileSoftSkills } from '@/domain/entities/Profile';

import * as S from './SoftSkillsSection.styles';

interface SoftSkillsSectionProps {
  content: ProfileSoftSkills;
}

export function SoftSkillsSection({ content }: SoftSkillsSectionProps) {
  return (
    <S.Section aria-labelledby="soft-skills-title">
      <S.Header>
        <S.Eyebrow>{content.eyebrow}</S.Eyebrow>
        <S.Title id="soft-skills-title">{content.title}</S.Title>
        <S.Description>{content.description}</S.Description>
      </S.Header>

      <S.SkillList>
        {content.items.map((item) => (
          <S.SkillCard key={item.title}>
            <S.SkillTitle>{item.title}</S.SkillTitle>
            <S.SkillDescription>{item.description}</S.SkillDescription>
          </S.SkillCard>
        ))}
      </S.SkillList>

      <S.AboutLink to="/about">{content.aboutLabel}</S.AboutLink>
    </S.Section>
  );
}
