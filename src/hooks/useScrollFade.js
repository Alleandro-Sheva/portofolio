"use client";

import { useState, useEffect, useRef } from "react";

export const useScrollFade = () => {
  const domRef = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.1 },
    );
    const { current } = domRef;
    if (current) {
      observer.observe(current);
    }
    return () => current && observer.unobserve(current);
  }, []);

  return [domRef, isVisible];
};
