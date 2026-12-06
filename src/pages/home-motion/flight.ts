import type { SceneFactory } from "./timeline";

const slit =
  "polygon(34% 54%, 42% 52%, 48% 54%, 55% 49%, 62% 51%, 69% 45%, 69% 58%, 34% 62%)";
const opening =
  "polygon(0 10%, 16% 2%, 31% 8%, 44% 0, 62% 6%, 100% 0, 100% 96%, 0 100%)";
const sheet =
  "polygon(0 0, 16% 0, 31% 0, 44% 0, 62% 0, 100% 0, 100% 100%, 0 100%)";

export function animateFlight(scene: SceneFactory) {
  const flight = scene(".collage-flight");
  flight
    .to(
      ".collage-camera",
      { xPercent: -18, yPercent: 9, z: 110, rotateY: -10, duration: 0.32 },
      0,
    )
    .to(
      ".collage-letter",
      {
        x: (index: number) => ((index * 47) % 241) - 120,
        y: (index: number) => ((index * 31) % 151) - 75,
        z: (index: number) => 70 + (index % 7) * 55,
        rotateY: (index: number) => ((index % 5) - 2) * 21,
        rotation: (index: number) => ((index % 9) - 4) * 7,
        scaleY: (index: number) => 1.15 + (index % 4) * 0.25,
        stagger: { each: 0.006, from: "center" },
        duration: 0.32,
      },
      0.025,
    )
    .to(".riot-hero-copy", { xPercent: -20, opacity: 0, duration: 0.28 }, 0.19)
    .to(
      ".collage-camera",
      {
        xPercent: -36,
        yPercent: -9,
        z: 182,
        rotateX: 9,
        rotateY: -18,
        duration: 0.38,
      },
      0.29,
    )
    .to(
      "[data-flight-layer]",
      {
        xPercent: (index: number) => (index % 2 ? 1 : -1) * (92 + index * 21),
        yPercent: (index: number) => (index - 3) * 29,
        z: (index: number) => 108 + index * 71,
        rotation: (index: number) => (index - 3) * 24,
        rotateY: (index: number) => (index % 2 ? 34 : -32),
        duration: 0.57,
        stagger: 0.018,
      },
      0.07,
    )
    .fromTo(
      ".collage-portal",
      { clipPath: slit, opacity: 0, scale: 0.46, rotation: -12 },
      {
        clipPath: opening,
        opacity: 1,
        scale: 0.94,
        rotation: 2,
        duration: 0.23,
      },
      0.31,
    )
    .to(
      ".collage-portal",
      { clipPath: sheet, scale: 1.13, rotation: 0, duration: 0.16 },
      0.54,
    )
    .to(
      ".collage-portal img",
      { scale: 2.45, xPercent: -17, yPercent: 6, duration: 0.51 },
      0.49,
    )
    .fromTo(
      ".collage-depth",
      { z: -130, scale: 0.72, opacity: 0 },
      {
        z: 0,
        scale: 1,
        opacity: 1,
        duration: 0.22,
      },
      0.49,
    )
    .to(".collage-depth h2", { scaleY: 1.18, duration: 0.17 }, 0.74)
    .set(".riot-collage", { visibility: "hidden" }, 0.7)
    .set(".collage-portal", { clipPath: "none" }, 0.7)
    .to(".collage-paper-tear", { scaleY: 1, duration: 0.23 }, 0.77);
}
