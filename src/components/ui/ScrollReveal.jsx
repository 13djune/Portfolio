import React, { useEffect, useRef, useState } from 'react';

const DELAY_CLASSES = {
  1: 'scroll-reveal-delay-1',
  2: 'scroll-reveal-delay-2',
  3: 'scroll-reveal-delay-3',
};

const ScrollReveal = ({
  children,
  className = '',
  delay = 0,
  threshold = 0.08,
  rootMargin = '0px 0px -40px 0px',
  as: Component = 'div',
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSettled, setIsSettled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setIsSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!isVisible || isSettled) return;
    const timeoutMs = 800 + (delay ? delay * 90 : 0);
    const timer = setTimeout(() => setIsSettled(true), timeoutMs);
    return () => clearTimeout(timer);
  }, [isVisible, isSettled, delay]);

  const delayClass = !isSettled && DELAY_CLASSES[delay] ? DELAY_CLASSES[delay] : '';

  const handleTransitionEnd = (e) => {
    if (e.target === e.currentTarget && e.propertyName === 'transform') {
      setIsSettled(true);
    }
  };

  return (
    <Component
      ref={ref}
      onTransitionEnd={handleTransitionEnd}
      className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${isSettled ? 'is-settled' : ''} ${delayClass} ${className}`.trim()}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;
