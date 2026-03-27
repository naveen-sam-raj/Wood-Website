import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Fade-in + slide-up animation on scroll using GSAP ScrollTrigger.
 * @param {string|React.RefObject} target - CSS selector or ref
 * @param {object} options - GSAP/ScrollTrigger options override
 */
export const useScrollReveal = (target, options = {}) => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: target,
            start: 'top 85%',
            toggleActions: 'play none none none',
            ...options.scrollTrigger,
          },
          ...options,
        }
      );
    });
    return () => ctx.revert();
  }, []);
};
