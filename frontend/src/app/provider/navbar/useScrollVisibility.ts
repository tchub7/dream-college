"use client";

import { useEffect, useRef, useState } from "react";
import { SCROLL_CONFIG } from "./nav.constants";

interface UseScrollVisibilityOptions {
  onHide?: () => void;
}

export function useScrollVisibility({
  onHide,
}: UseScrollVisibilityOptions = {}) {
  const [isNavVisible, setIsNavVisible] = useState<boolean>(true);
  const lastScrollYRef = useRef<number>(0);
  const accumulatedDeltaRef = useRef<number>(0);
  const onHideRef = useRef(onHide);

  useEffect(() => {
    onHideRef.current = onHide;
  }, [onHide]);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      // Near top of page -> always show navbar
      if (currentY <= SCROLL_CONFIG.topOffset) {
        accumulatedDeltaRef.current = 0;
        setIsNavVisible(true);
        return;
      }

      // Accumulate movement in the same direction until `frequency` is crossed
      if (
        (delta > 0 && accumulatedDeltaRef.current < 0) ||
        (delta < 0 && accumulatedDeltaRef.current > 0)
      ) {
        accumulatedDeltaRef.current = 0;
      }

      accumulatedDeltaRef.current += delta;

      if (Math.abs(accumulatedDeltaRef.current) < SCROLL_CONFIG.frequency) {
        return;
      }

      const scrolledDown = accumulatedDeltaRef.current > 0;
      const shouldHide = SCROLL_CONFIG.reverseDirection
        ? !scrolledDown
        : scrolledDown;

      setIsNavVisible(!shouldHide);
      if (shouldHide) {
        onHideRef.current?.();
      }
      accumulatedDeltaRef.current = 0;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return isNavVisible;
}
