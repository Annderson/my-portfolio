import { useEffect, useRef, useState } from 'react';

interface UseRevealOnScrollOptions {
  threshold?: number | number[];
  rootMargin?: string;
  mode?: 'once' | 'enter';
}

export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>({
  threshold = 0,
  rootMargin = '0px 0px -10% 0px',
  mode = 'once',
}: UseRevealOnScrollOptions = {}) {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    const element = ref.current;

    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') return;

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
