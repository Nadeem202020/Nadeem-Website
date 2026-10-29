import { useEffect, useState } from "react";

export default function useScrollAnimation(ref, options = {}) {
  const {
    threshold = 0.15,
    root = null,
    rootMargin = "0px",
    triggerOnce = true,
  } = options;
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const element = ref?.current;

    if (!element || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          if (triggerOnce) {
            observer.unobserve(entry.target);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, root, rootMargin },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, root, rootMargin, threshold, triggerOnce]);

  return isVisible;
}
