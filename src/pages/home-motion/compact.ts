import type { MotionEngine } from "./timeline";

export function animateCompact(gsap: MotionEngine) {
  const follow = (trigger: string, start = "top 86%", end = "bottom 38%") =>
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger, start, end, scrub: true },
    });

  follow(".riot-hero", "top top", "bottom 35%")
    .to(
      "[data-flight-layer]",
      {
        xPercent: (index: number) => (index % 2 ? 18 : -16) * (1 + index / 8),
        yPercent: (index: number) => (index - 3) * 6,
        z: (index: number) => `+=${16 + index * 6}`,
        rotation: (index: number) => (index - 3) * 4,
        duration: 1,
      },
      0,
    )
    .to(
      ".collage-letter",
      {
        y: (index: number) => ((index % 3) - 1) * 6,
        rotation: (index: number) => ((index % 5) - 2) * 2,
        scaleY: 1.08,
        duration: 0.69,
      },
      0.31,
    );

  follow(".collage-board")
    .fromTo(
      ".collage-board",
      { rotateY: -10, scale: 0.92 },
      { rotateY: 7, scale: 1, duration: 1 },
      0,
    )
    .fromTo(
      ".collage-block",
      {
        xPercent: (index: number) => (index % 2 ? 17 : -19),
        rotation: (index: number) => (index % 2 ? 10 : -11),
      },
      { xPercent: 0, rotation: 0, duration: 0.52, stagger: 0.036 },
      0,
    )
    .to(
      ".collage-block-photo",
      { rotation: -7, xPercent: -16, scale: 1.09, duration: 0.28 },
      0.72,
    )
    .to(
      ".collage-block-text",
      { rotation: 6, xPercent: 18, duration: 0.28 },
      0.72,
    )
    .to(
      ".collage-board-grid",
      { opacity: 0.35, skewX: -11, duration: 0.42 },
      0.58,
    );

  follow(".collage-editor-art")
    .fromTo(
      ".collage-editor-art",
      { rotateY: -16, scale: 0.91 },
      { rotateY: 9, scale: 1, duration: 1 },
      0,
    )
    .to(
      ".collage-editor-mid",
      { z: "+=42", xPercent: 13, rotation: 16, duration: 0.65 },
      0,
    )
    .to(
      ".collage-editor-front, .collage-editor-selection",
      { z: "+=35", xPercent: -10, scale: 1.13, duration: 0.6 },
      0.37,
    );

  follow(".collage-end", "top 95%", "center 55%")
    .fromTo(
      ".collage-wordmark span",
      {
        yPercent: (index: number) => (index % 2 ? 27 : -23),
        rotation: (index: number) => (index % 2 ? -13 : 10),
        scaleY: 0.78,
      },
      { yPercent: 0, rotation: 0, scaleY: 1, duration: 0.7, stagger: 0.055 },
      0,
    )
    .fromTo(
      ".collage-tape",
      { xPercent: -12 },
      { xPercent: 3, duration: 1 },
      0,
    );
}
