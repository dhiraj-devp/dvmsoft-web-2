"use client";

import { process } from "@/lib/content";
import { useEffect, useRef, useState } from "react";

type Step = {
  title: string;
  text: string;
  icon?: string;
};

export function Workflow({
  steps = process,
  title = "How we work.",
}: {
  steps?: readonly Step[];
  title?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [x, setX] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const frame = frameRef.current;
    const track = trackRef.current;
    if (!section || !pin || !frame || !track) return;

    const mobile = window.matchMedia("(max-width: 1023px)");

    const onScroll = () => {
      if (!mobile.matches) {
        setX(0);
        setHeight(0);
        return;
      }
      const distance = Math.max(0, track.scrollWidth - frame.clientWidth);
      const traveled = Math.min(Math.max(64 - section.getBoundingClientRect().top, 0), distance);
      setX(traveled);
      setHeight(pin.offsetHeight + distance);
    };

    onScroll();
    mobile.addEventListener("change", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mobile.removeEventListener("change", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="workflow" style={height > 0 ? { height } : undefined}>
      <div ref={pinRef} className="workflow-pin">
        <div className="shell">
          <h2 className="h2">{title}</h2>
          <div ref={frameRef} className="workflow-frame">
            <ol ref={trackRef} className="workflow-track" style={{ transform: `translate3d(${-x}px, 0, 0)` }}>
              {steps.map((step) => (
                <li key={step.title} className="workflow-step">
                  <StepMark name={step.icon ?? step.title} />
                  <h3 className="mt-6 text-lg tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepMark({ name }: { name: string }) {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink">
      <StepIcon name={name} />
    </span>
  );
}

function StepIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    Plan: (
      <>
        <circle cx="8" cy="8" r="5.2" />
        <path d="M8 5.2v3l2 1.2" />
      </>
    ),
    Design: (
      <>
        <path d="M3.2 12.4 9.4 4.2a1 1 0 0 1 1.5 0l1 1.2" />
        <path d="M3.2 12.4h2.6" />
      </>
    ),
    Build: (
      <>
        <path d="M6.2 4.2 3 8l3.2 3.8" />
        <path d="M9.8 4.2 13 8l-3.2 3.8" />
      </>
    ),
    Prove: (
      <>
        <circle cx="8" cy="8" r="5.2" />
        <path d="M5.6 8.1 7.2 9.7 10.5 6.4" />
      </>
    ),
    Launch: (
      <>
        <path d="M8 12.6V4.2" />
        <path d="M4.8 7.2 8 4l3.2 3.2" />
      </>
    ),
  };

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        {paths[name] ?? paths.Plan}
      </g>
    </svg>
  );
}
