import { useEffect, useRef, useState } from 'react';

interface UseRevealOnScrollOptions {
  threshold?: number | number[];
  rootMargin?: string;
  /**
   * - `once`: dispara na primeira entrada e desconecta o observer.
   * - `enter`: marca `isVisible` como true ao entrar e false ao sair,
   *   permitindo que o elemento seja re-animado ao voltar para a tela.
   */
  mode?: 'once' | 'enter';
}

/**
 * Observa um elemento e sinaliza quando ele entra (ou sai) da viewport.
 *
 * Os padrões são deliberadamente frouxos: o alvo costuma ser um container
 * bem mais alto que a viewport, então exigir uma fração grande dele visível
 * nunca dispararia.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>({
  threshold = 0,
  rootMargin = '0px 0px -10% 0px',
  mode = 'once',
}: UseRevealOnScrollOptions = {}) {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsVisible(true);

          if (mode === 'once') {
            observer.disconnect();
          }

          return;
        }

        if (mode === 'enter') {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, mode]);

  return { ref, isVisible };
}
