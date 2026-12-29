import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  variant?: 'slide' | 'scale' | 'fade';
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  variant = 'slide',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let hiddenState = 'opacity-0';
  if (variant === 'scale') {
    hiddenState = 'opacity-0 scale-[0.965]';
  } else if (variant === 'slide') {
    const offset =
      direction === 'up'
        ? 'translate-y-6'
        : direction === 'down'
          ? '-translate-y-6'
          : direction === 'left'
            ? 'translate-x-6'
            : direction === 'right'
              ? '-translate-x-6'
              : '';
    hiddenState = `opacity-0 ${offset}`;
  }

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? 'opacity-100 translate-x-0 translate-y-0 scale-100'
          : `will-change-[opacity,transform] ${hiddenState}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
