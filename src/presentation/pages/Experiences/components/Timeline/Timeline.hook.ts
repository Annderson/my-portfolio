import { useMemo } from 'react';
import { useRevealOnScroll } from '@/presentation/hooks';

import type { ExperienceItem } from '@/domain/entities/Experience';

/** Atraso entre um item e seu primeiro destaque. */
export const HIGHLIGHT_LEAD = 0.1;
/** Atraso entre destaques consecutivos. */
export const HIGHLIGHT_STEP = 0.09;
/** Teto para o atraso acumulado, para o último card não esperar demais. */
export const MAX_HIGHLIGHT_DELAY = 0.45;

/** Soma de destaques que antecedem cada experiência. */
export function getHighlightOffsets(items: ExperienceItem[]): number[] {
  return items.map((_, index) =>
    items
      .slice(0, index)
      .reduce((total, item) => total + item.highlights.length, 0)
  );
}

interface UseTimelineProps {
  items: ExperienceItem[];
}

export function useTimeline({ items }: UseTimelineProps) {
  const highlightOffsets = useMemo(() => getHighlightOffsets(items), [items]);

  /**
   * Cada item é revelado individualmente quando entra na tela, então o atraso
   * do destaque é apenas o cascateamento dentro do próprio card (limitado para
   * os últimos cards não ficarem esperando a animação começar).
   */
  const getHighlightDelay = (itemIndex: number, highlightIndex: number) => {
    const offset = highlightOffsets[itemIndex] ?? 0;
    const step = (offset + highlightIndex) * HIGHLIGHT_STEP;

    return HIGHLIGHT_LEAD + Math.min(step, MAX_HIGHLIGHT_DELAY);
  };

  return { getHighlightDelay };
}

/** Reveal de cada item da timeline, disparado quando ele entra na tela. */
export function useTimelineItemReveal() {
  const { ref, isVisible } = useRevealOnScroll<HTMLLIElement>({
    threshold: 0,
    rootMargin: '0px 0px -15% 0px',
    mode: 'once',
  });

  return { ref, isRevealed: isVisible };
}
