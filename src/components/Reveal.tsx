import { useEffect, useRef, useState } from 'react';
import type { ReactNode, CSSProperties, ElementType } from 'react';

type RevealStyle = 'up' | 'left' | 'right' | 'scale' | 'none';

const hidden: Record<RevealStyle, string> = {
  up: 'opacity-0 translate-y-5 sm:translate-y-8',
  left: 'opacity-0 translate-y-4 sm:translate-y-0 sm:-translate-x-8',
  right: 'opacity-0 translate-y-4 sm:translate-y-0 sm:translate-x-8',
  scale: 'opacity-0 scale-95',
  none: 'opacity-0',
};

/**
 * Fade-and-slide scroll reveal. Uses gentler vertical reveals on mobile
 * to prevent horizontal jitter, and respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  style = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  style?: RevealStyle;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const effectiveDelay = isMobile ? Math.min(delay, 120) : delay;
  const inlineStyle: CSSProperties = { transitionDelay: `${effectiveDelay}ms` };

  return (
    <Tag
      ref={ref}
      style={inlineStyle}
      className={`transform-gpu transition-all duration-500 ease-out sm:duration-700 ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hidden[style]
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
