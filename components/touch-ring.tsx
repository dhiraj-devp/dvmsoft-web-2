"use client";

import { useEffect, useRef } from "react";

export function TouchRing() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    let touching = false;

    const place = (x: number, y: number) => {
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.dataset.on = "true";
    };
    const center = (touches: TouchList) => {
      let x = 0;
      let y = 0;
      for (let i = 0; i < touches.length; i++) {
        x += touches[i].clientX;
        y += touches[i].clientY;
      }
      place(x / touches.length, y / touches.length);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 0) return;
      touching = true;
      center(event.touches);
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length === 0) return;
      touching = true;
      center(event.touches);
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        center(event.touches);
        return;
      }
      touching = false;
      ring.dataset.on = "false";
    };
    const onPointerMove = (event: PointerEvent) => {
      if (touching || event.pointerType === "touch") return;
      place(event.clientX, event.clientY);
    };
    const onMouseMove = (event: MouseEvent) => {
      if (touching) return;
      place(event.clientX, event.clientY);
    };
    const onLeave = () => {
      if (touching) return;
      ring.dataset.on = "false";
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={ringRef} className="touch-ring" data-on="false" aria-hidden="true">
      <span className="touch-ring-band" />
    </div>
  );
}
