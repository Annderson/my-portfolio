import { stacks } from '../../Home.helper';

import * as S from './TechStack.styles';
import { fontSizeByLevel, levelLabel } from './TechStack.helper';
import type { TechStackProps } from './TechStack.types';
import { useTechStack } from './TechStack.hook';

export function TechStack({ stack }: TechStackProps) {
  const { isVisible, sectionRef } = useTechStack()

  return (
    <S.Section ref={sectionRef}>
      <S.Header>
        <S.Eyebrow>{stack.whatWork}</S.Eyebrow>
        <S.Title>{stack.mayStack}</S.Title>
        <S.Description>{stack.technologiesAndTools}</S.Description>
      </S.Header>

      <S.StackContainer $isVisible={isVisible}>
        {stacks.map((tech, index) => (
          <S.StackItem
            key={tech.name}
            $level={tech.level}
            $fontSize={fontSizeByLevel[tech.level]}
            $index={index}
            title={`${tech.name} - ${levelLabel[tech.level]}`}
          >
            {tech.name}
          </S.StackItem>
        ))}
      </S.StackContainer>
    </S.Section>
  );
}
