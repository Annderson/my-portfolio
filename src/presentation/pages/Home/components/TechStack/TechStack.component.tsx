import { useEffect, useRef, useState } from 'react';

import * as S from './TechStack.styles';
import { fontSizeByLevel, levelLabel, stacks } from './TechStack.helper';
import type { TechStackProps } from './TechStack.types';

export function TechStack({ stack }: TechStackProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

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
