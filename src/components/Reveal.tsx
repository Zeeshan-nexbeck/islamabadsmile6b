import { useEffect, useRef, useState } from 'react';
import type { ReactNode, CSSProperties, ElementType } from 'react';

type RevealStyle = 'up' | 'left' | 'right' | 'scale' | 'none';

const hidden: Record<RevealStyle, string> = {
  up: 'opacity-0 translate-y-8',
  left: 'opacity-0 -translate-x-8',
  right: 'opacity-0 translate-x-8',
  scale: 'opacity-0 scale-95',
  none: 'opacity-0',
};

/**
 * Fade-and-slide scroll reveal. Wraps children in a div that transitions
 * in when it enters the viewport (once), with optional stagger delay.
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const inlineStyle: CSSProperties = { transitionDelay: `${delay}ms` };

  return (
    <Tag
      ref={ref}
      style={inlineStyle}
      className={`transform-gpu transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hidden[style]
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
