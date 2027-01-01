import { stacks } from '../../Home.helper';
import type { StackCategory } from '../../Home.types';

import * as S from './TechStack.styles';
import type { TechStackProps } from './TechStack.types';
import { useTechStack } from './TechStack.hook';

export function TechStack({ stack }: TechStackProps) {
  const { isVisible, sectionRef } = useTechStack();
  const categories = Object.entries(stack.categories) as [StackCategory, string][];

  return (
    <S.Section ref={sectionRef}>
      <S.Header>
        <S.Eyebrow>{stack.whatWork}</S.Eyebrow>
        <S.Title>{stack.mayStack}</S.Title>
        <S.Description>{stack.technologiesAndTools}</S.Description>
      </S.Header>

      <S.StackContainer $isVisible={isVisible}>
        {categories.map(([category, title]) => (
          <S.CategoryCard key={category}>
            <S.CategoryTitle>{title}</S.CategoryTitle>
            <S.TechnologyGrid>
              {stacks
                .filter((technology) => technology.category === category)
                .map(({ name, icon: Icon, level }) => (
                  <S.TechnologyCard key={name} title={`${name} - ${stack.experienceLevels[level]}`}>
                    <S.TechnologyName>
                      <Icon aria-hidden="true" />
                      {name}
                    </S.TechnologyName>
                    <S.ExperienceBadge $level={level}>
                      {stack.experienceLevels[level]}
                    </S.ExperienceBadge>
                  </S.TechnologyCard>
                ))}
            </S.TechnologyGrid>
          </S.CategoryCard>
        ))}
      </S.StackContainer>
    </S.Section>
  );
}
