import { useEffect, useState, useRef } from 'react';

/**
 * Custom hook to detect when an element is visible in the viewport.
 * @param {Object} options - IntersectionObserver configuration options.
 * @param {boolean} options.triggerOnce - If true, the observer stops after the first intersection.
 * @returns {Array} [elementRef, isIntersecting]
 */
export function useIntersectionObserver(options = {}) {
  const { triggerOnce = true, threshold = 0.1, rootMargin = '0px' } = options;
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (triggerOnce) {
          observer.unobserve(element);
        }
      } else {
        if (!triggerOnce) {
          setIsIntersecting(false);
        }
      }
    }, { threshold, rootMargin });

    observer.observe(element);

    return () => {
      if (element && !triggerOnce) {
        observer.unobserve(element);
      }
    };
  }, [triggerOnce, threshold, rootMargin]);

  return [elementRef, isIntersecting];
}
