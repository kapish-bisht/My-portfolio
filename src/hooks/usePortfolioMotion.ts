import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function usePortfolioMotion(
  rootRef: RefObject<HTMLElement | null>,
  ready: boolean,
  projectKey: string,
) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !ready) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    let refreshFrame = 0;

    media.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        desktop:
          "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
        mobile:
          "(max-width: 900px) and (prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        const reduced = Boolean(conditions?.reduce);
        const desktop = Boolean(conditions?.desktop);
        let slowDownTimer = 0;
        const context = gsap.context(() => {
          const progress = root.querySelector<HTMLElement>(".scroll-progress-fill");
          if (progress) {
            ScrollTrigger.create({
              trigger: root,
              start: "top top",
              end: "bottom bottom",
              onUpdate: (trigger) =>
                gsap.set(progress, { scaleX: trigger.progress }),
            });
          }

          if (reduced) return;

          root.querySelectorAll<HTMLElement>(".split-heading").forEach((heading) => {
            const characters = heading.querySelectorAll<HTMLElement>(".split-char");
            gsap.fromTo(
              characters,
              { autoAlpha: 0, yPercent: 120, rotate: 6 },
              {
                autoAlpha: 1,
                yPercent: 0,
                rotate: 0,
                duration: 0.52,
                stagger: 0.014,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: heading,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          });

          root.querySelectorAll<HTMLElement>(".reveal-up").forEach((element) => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, y: 34 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });

          root.querySelectorAll<HTMLElement>(".service-card").forEach((card, index) => {
            gsap.fromTo(
              card,
              { autoAlpha: 0, y: 45, rotate: index % 2 ? 3 : -3 },
              {
                autoAlpha: 1,
                y: 0,
                rotate: 0,
                duration: 0.7,
                delay: index * 0.08,
                ease: "back.out(1.2)",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });

          root.querySelectorAll<HTMLElement>(".skill-card").forEach((card, index) => {
            gsap.fromTo(
              card,
              {
                autoAlpha: 0,
                x: index % 2 === 0 ? -70 : 70,
                rotate: index % 2 === 0 ? -4 : 4,
              },
              {
                autoAlpha: 1,
                x: 0,
                rotate: 0,
                duration: 0.72,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          });

          root.querySelectorAll<HTMLElement>(".timeline-stop").forEach((stop) => {
            gsap.fromTo(
              stop,
              { autoAlpha: 0, scale: 0.25 },
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.55,
                ease: "back.out(1.7)",
                scrollTrigger: {
                  trigger: stop,
                  start: "top 76%",
                  once: true,
                },
              },
            );
          });

          const timelineFill = root.querySelector<HTMLElement>(".timeline-fill");
          if (timelineFill) {
            gsap.fromTo(
              timelineFill,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: ".history-list",
                  start: "top 70%",
                  end: "bottom 65%",
                  scrub: 0.7,
                },
              },
            );
          }

          const ticker = root.querySelector<HTMLElement>(".ticker-track");
          if (ticker) {
            const tickerTween = gsap.to(ticker, {
              xPercent: -50,
              duration: desktop ? 34 : 48,
              ease: "none",
              repeat: -1,
            });
            ScrollTrigger.create({
              trigger: root,
              start: "top top",
              end: "bottom bottom",
              onUpdate: (trigger) => {
                gsap.to(tickerTween, {
                  timeScale: 1 + Math.min(Math.abs(trigger.getVelocity()) / 1400, 2.8),
                  duration: 0.18,
                  overwrite: true,
                });
                window.clearTimeout(slowDownTimer);
                slowDownTimer = window.setTimeout(() => {
                  gsap.to(tickerTween, {
                    timeScale: 1,
                    duration: 0.65,
                    ease: "power2.out",
                  });
                }, 160);
              },
            });
          }

          root.querySelectorAll<HTMLElement>(".parallax-layer").forEach((layer) => {
            const distance = Number(layer.dataset.parallax ?? 18);
            gsap.to(layer, {
              yPercent: -distance,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.8,
              },
            });
          });

          const roleWords = root.querySelectorAll<HTMLElement>(".role-word");
          if (roleWords.length > 1) {
            gsap.set(roleWords, { autoAlpha: 0, y: 12 });
            gsap.set(roleWords[0], { autoAlpha: 1, y: 0 });
            const roleTimeline = gsap.timeline({ repeat: -1 });
            roleWords.forEach((current, index) => {
              const next = roleWords[(index + 1) % roleWords.length];
              roleTimeline
                .to(
                  current,
                  {
                    autoAlpha: 0,
                    y: -12,
                    duration: 0.3,
                    ease: "power2.in",
                  },
                  "+=2.8",
                )
                .fromTo(
                  next,
                  { autoAlpha: 0, y: 12 },
                  {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.35,
                    ease: "power2.out",
                  },
                  "<",
                );
            });
          }

          const heading = root.querySelector<HTMLElement>(".case-art");
          if (heading) {
            gsap.to(heading, {
              yPercent: -8,
              rotate: 2,
              ease: "none",
              scrollTrigger: {
                trigger: ".case-study",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            });
          }

          const atmosphere = document.documentElement;
          root.querySelectorAll<HTMLElement>("[data-hue]").forEach((section) => {
            gsap.to(atmosphere, {
              "--ambient-hue": section.dataset.hue ?? "290",
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                end: "bottom 25%",
                scrub: 0.5,
              },
            });
          });

          const projectRail = root.querySelector<HTMLElement>(".projects-rail");
          const projectTrack = root.querySelector<HTMLElement>(".project-track");
          if (
            desktop &&
            projectKey.split(",").length > 1 &&
            projectRail &&
            projectTrack
          ) {
            const getTravel = () =>
              Math.max(0, projectTrack.scrollWidth - projectRail.clientWidth);
            gsap.to(projectTrack, {
              x: () => -getTravel(),
              ease: "none",
              scrollTrigger: {
                trigger: projectRail,
                start: "top top+=96",
                end: () =>
                  `+=${Math.max(getTravel(), window.innerHeight * 0.8)}`,
                pin: projectRail,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
          }

          const face = root.querySelector<HTMLCanvasElement>(".particle-bust");
          if (desktop && face) {
            const split = { amount: 0 };
            gsap.to(split, {
              amount: 1,
              ease: "none",
              onUpdate: () =>
                face.dispatchEvent(
                  new CustomEvent("head-split", { detail: split.amount }),
                ),
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.7,
              },
            });
          }
        }, root);

        refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => {
          window.clearTimeout(slowDownTimer);
          context.revert();
        };
      },
      root,
    );

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media.revert();
    };
  }, [projectKey, ready, rootRef]);
}
