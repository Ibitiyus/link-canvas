import type { gsap } from "gsap";

export type MotionEngine = typeof gsap;
export type SceneFactory = (selector: string) => gsap.core.Timeline;

export function makeScene(gsap: MotionEngine, selector: string) {
  return gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: selector,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.32,
      invalidateOnRefresh: true,
    },
  });
}
