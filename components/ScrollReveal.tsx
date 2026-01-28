import React, { useState, useEffect, useRef } from 'react';

interface ScrollRevealProps {
  className?: string;
  delay?: number; // Delay in milliseconds
  animation?: 'fade-up' | 'fade-in' | 'slide-in-right' | 'slide-in-left';
}

export const ScrollReveal: React.FC<React.PropsWithChildren<ScrollRevealProps>> = ({ 
  children, 
  className = "", 
  delay = 0,
  animation = 'fade-up'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add a tiny delay before triggering to ensure layout is stable
          setTimeout(() => setIsVisible(true), 50);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getAnimationClass = () => {
    if (!isVisible) {
      switch (animation) {
        case 'fade-up': return 'opacity-0 translate-y-12';
        case 'fade-in': return 'opacity-0 scale-95';
        case 'slide-in-right': return 'opacity-0 translate-x-12';
        case 'slide-in-left': return 'opacity-0 -translate-x-12';
        default: return 'opacity-0 translate-y-12';
      }
    }
    return 'opacity-100 translate-y-0 translate-x-0 scale-100';
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${getAnimationClass()} ${className}`}
    >
      {children}
    </div>
  );
};