import { useCallback, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { profile } from "../data/portfolio";

type IntroLoaderProps = {
  onComplete: () => void;
};

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);
  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete();
  }, [onComplete]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    finishedRef.current = false;
    const completionTimer = window.setTimeout(finish, 3000);
    const previousOverflow = document.body.style.overflow;
    const app = document.querySelector(".site-shell");
    const previousInert = app?.hasAttribute("inert") ?? false;
    const previousHidden = app?.getAttribute("aria-hidden") ?? null;
    document.body.style.overflow = "hidden";
    app?.setAttribute("inert", "");
    app?.setAttribute("aria-hidden", "true");

    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const count = { value: 0 };
      const timeline = gsap.timeline({ onComplete: finish });
      timeline
        .to(".loader-blob--pink", {
          x: 56,
          y: 8,
          scale: 1.14,
          duration: 0.88,
          ease: "power2.inOut",
        }, 0)
        .to(".loader-blob--blue", {
          x: -47,
          y: -3,
          scale: 1.1,
          duration: 0.88,
          ease: "power2.inOut",
        }, 0)
        .to(".loader-blob--lime", {
          x: 4,
          y: -48,
          scale: 1.16,
          duration: 0.88,
          ease: "power2.inOut",
        }, 0)
        .to(".loader-blob", { autoAlpha: 0, scale: 0.2, duration: 0.28 }, 0.86)
        .fromTo(
          ".loader-star",
          { autoAlpha: 0, scale: 0.25, rotation: -70 },
          {
            autoAlpha: 1,
            scale: 1,
            rotation: 290,
            duration: 0.9,
            ease: "back.out(1.7)",
          },
          1,
        )
        .to(
          count,
          {
            value: 100,
            duration: 0.94,
            ease: "power1.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `${Math.round(count.value)}%`;
              }
            },
          },
          1.02,
        )
        .fromTo(
          ".loader-name-letter",
          { autoAlpha: 0, yPercent: 110, rotation: 8 },
          {
            autoAlpha: 1,
            yPercent: 0,
            rotation: 0,
            duration: 0.32,
            stagger: 0.027,
            ease: "back.out(1.5)",
          },
          2.02,
        )
        .to(".loader-name", { autoAlpha: 0, y: -12, duration: 0.16 }, 2.57)
        .to(
          ".loader-door--top",
          { yPercent: -105, duration: 0.42, ease: "power3.inOut" },
          2.58,
        )
        .to(
          ".loader-door--bottom",
          { yPercent: 105, duration: 0.42, ease: "power3.inOut" },
          2.58,
        )
        .to(".loader-stage", { autoAlpha: 0, duration: 0.15 }, 2.58);
    }, root);

    return () => {
      window.clearTimeout(completionTimer);
      context.revert();
      document.body.style.overflow = previousOverflow;
      if (!previousInert) app?.removeAttribute("inert");
      if (previousHidden === null) {
        app?.removeAttribute("aria-hidden");
      } else {
        app?.setAttribute("aria-hidden", previousHidden);
      }
    };
  }, [finish]);

  const letterParts = profile.name.split("").map((letter, index) => (
    <span
      className="loader-name-letter"
      key={`${letter}-${index}`}
      aria-hidden="true"
    >
      {letter === " " ? "\u00a0" : letter}
    </span>
  ));

  return (
    <div
      className="intro-loader"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
    >
      <div className="loader-door loader-door--top" aria-hidden="true" />
      <div className="loader-door loader-door--bottom" aria-hidden="true" />
      <div className="loader-stage">
        <div className="loader-mark" aria-hidden="true">
          <span className="loader-blob loader-blob--pink" />
          <span className="loader-blob loader-blob--blue" />
          <span className="loader-blob loader-blob--lime" />
          <svg
            className="loader-star"
            viewBox="0 0 160 160"
            role="presentation"
          >
            <defs>
              <linearGradient id="loaderChrome" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.22" stopColor="#b6a7c3" />
                <stop offset="0.39" stopColor="#ffffff" />
                <stop offset="0.58" stopColor="#6b5b79" />
                <stop offset="0.78" stopColor="#f8efff" />
                <stop offset="1" stopColor="#9584a4" />
              </linearGradient>
            </defs>
            <path
              d="M80 5 96 58 151 42 110 81 151 119 96 104 80 157 64 104 9 119 50 81 9 42 64 58Z"
              fill="url(#loaderChrome)"
              stroke="#2a0a4a"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M80 19 88 69 137 52 98 82 137 109 88 94 80 143 72 94 23 109 62 82 23 52 72 69Z"
              fill="none"
              stroke="rgba(255,255,255,.82)"
              strokeWidth="3"
            />
          </svg>
        </div>
        <div className="loader-counter" aria-live="polite">
          <span ref={counterRef}>0%</span>
          <span>BUILDING A LITTLE UNIVERSE</span>
        </div>
        <h1 className="loader-name" aria-label={profile.name}>
          {letterParts}
        </h1>
      </div>
      <button
        className="loader-skip"
        type="button"
        autoFocus
        onClick={finish}
        aria-label="Skip portfolio intro"
      >
        Skip <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
