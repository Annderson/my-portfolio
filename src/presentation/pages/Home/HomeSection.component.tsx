import { useEffect, useRef, useState, type AnimationEvent, type ReactNode } from 'react';
import * as S from './Home.styles';

type PageTurnPhase = 'hidden' | 'entering' | 'visible' | 'leaving';

interface HomeSectionProps {
  children: ReactNode;
}

export function HomeSection({ children }: HomeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const hasEntered = useRef(false);
  const [phase, setPhase] = useState<PageTurnPhase>(
    () => typeof IntersectionObserver === 'undefined' ? 'visible' : 'hidden',
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;

      if (entry.isIntersecting) {
        hasEntered.current = true;
        setPhase('entering');
      } else if (hasEntered.current) {
        setPhase('leaving');
      }
    }, { threshold: 0.2 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const finishPageTurn = (event: AnimationEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    setPhase((current) => {
      if (current === 'entering') return 'visible';
      if (current === 'leaving') return 'hidden';
      return current;
    });
  };

  return (
    <S.PageSection
      ref={sectionRef}
      $phase={phase}
      onAnimationEnd={finishPageTurn}
      data-home-section
      data-transition={phase}
    >
      {children}
    </S.PageSection>
  );
}
