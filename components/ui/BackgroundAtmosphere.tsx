"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

export function BackgroundAtmosphere() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    let frame = 0;

    const updatePointer = (event: PointerEvent) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;

        document.documentElement.style.setProperty("--cursor-x", `${x}%`);
        document.documentElement.style.setProperty("--cursor-y", `${y}%`);
      });
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, [reduceMotion]);

  return (
    <div aria-hidden="true" className="site-atmosphere">
      <div className="site-atmosphere__grid" />
      <div className="site-atmosphere__glow" />
      <div className="site-atmosphere__grain" />
    </div>
  );
}
