import type { SceneFactory } from "./timeline";

const blocks = [
  {
    selector: ".collage-block-text",
    loose: [-38, 29, -13, 35],
    remixed: [61, 43, 9, 60],
  },
  {
    selector: ".collage-block-photo",
    loose: [0, -31, 12, 72],
    remixed: [-84, 11, -13, 27],
  },
  {
    selector: ".collage-block-gif",
    loose: [-32, 3, 10, 87],
    remixed: [60, 44, -8, 92],
  },
  {
    selector: ".collage-block-music",
    loose: [14, -4, -12, 106],
    remixed: [30, -10, 10, 68],
  },
  {
    selector: ".collage-block-link",
    loose: [61, -33, 12, 42],
    remixed: [-90, 22, -9, 105],
  },
  {
    selector: ".collage-block-mark",
    loose: [50, -67, 25, 115],
    remixed: [-105, -170, -45, 70],
  },
];

function placement([xPercent, yPercent, rotation, z]: number[]) {
  return { xPercent, yPercent, rotation, z };
}

export function animateAssembly(scene: SceneFactory) {
  const assembly = scene(".collage-assembly");
  blocks.forEach(({ selector, loose, remixed }, index) => {
    const side = index % 2 ? 1 : -1;
    assembly
      .fromTo(
        selector,
        {
          xPercent: (index === 1 ? 14 : 150) * side,
          yPercent: index < 3 ? -71 : 93,
          z: index === 1 ? 335 : -420 - index * 54,
          rotateY: 65 * side,
          rotation: (index - 2) * 18,
          scale: index === 1 ? 1.9 : 0.7,
        },
        {
          xPercent: 0,
          yPercent: 0,
          z: 0,
          rotateY: 0,
          rotation: 0,
          scale: 1,
          duration: 0.28,
        },
        index * 0.022,
      )
      .to(
        selector,
        { ...placement(loose), scale: index % 2 ? 1.12 : 0.91, duration: 0.22 },
        0.43 + index * 0.013,
      )
      .to(
        selector,
        {
          ...placement(remixed),
          scale: index === 1 ? 1.24 : 0.96,
          duration: 0.23,
        },
        0.73 + index * 0.008,
      );
  });

  assembly
    .fromTo(
      ".collage-board",
      { rotateY: -26, rotateX: 16, z: -84 },
      {
        rotateY: 0,
        rotateX: 4,
        z: 0,
        duration: 0.32,
      },
      0,
    )
    .to(
      ".collage-board",
      { rotateY: 20, rotateX: -11, xPercent: -5, duration: 0.31 },
      0.32,
    )
    .to(
      ".collage-board",
      { rotateY: -12, rotateX: 14, xPercent: 2, duration: 0.37 },
      0.63,
    )
    .to(
      ".collage-board-grid",
      { opacity: 0.2, skewX: -23, scale: 1.16, duration: 0.31 },
      0.39,
    )
    .to(
      ".collage-board-grid",
      { opacity: 0.53, skewX: 9, scale: 0.94, duration: 0.3 },
      0.7,
    )
    .fromTo(
      ".collage-assembly-cursor",
      { opacity: 0, x: -110, y: -65, z: 126 },
      {
        opacity: 1,
        x: -46,
        y: -48,
        duration: 0.12,
      },
      0.32,
    )
    .to(".collage-assembly-cursor", { x: -139, y: 29, duration: 0.23 }, 0.44)
    .to(".collage-assembly-cursor", { x: 41, y: 71, duration: 0.28 }, 0.68);
}

export function animateEditor(scene: SceneFactory) {
  const editor = scene(".collage-editor");
  const selection = ".collage-editor-front, .collage-editor-selection";
  const active = { backgroundColor: "#b72321", color: "#fff8eb" };
  const neutral = { backgroundColor: "#eee8db", color: "#171513" };

  editor
    .fromTo(
      ".collage-editor-art",
      { rotateY: -27, rotateX: 18, z: -120 },
      {
        rotateY: -4,
        rotateX: 11,
        z: 0,
        duration: 0.32,
      },
      0,
    )
    .to(
      ".collage-editor-art",
      { rotateY: 27, rotateX: -14, z: 96, duration: 0.32 },
      0.34,
    )
    .to(
      ".collage-editor-art",
      { rotateY: 0, rotateX: 0, z: 0, xPercent: 6, duration: 0.33 },
      0.67,
    )
    .to(".collage-editor-back", { z: 24, xPercent: -22, duration: 0.24 }, 0.38)
    .to(
      ".collage-editor-mid",
      { z: 144, xPercent: 24, rotation: 17, duration: 0.3 },
      0.34,
    )
    .to(selection, { z: 82, xPercent: 29, yPercent: -32, duration: 0.18 }, 0.06)
    .to(selection, { scale: 1.26, rotation: -16, duration: 0.21 }, 0.24)
    .to(selection, { z: 215, xPercent: -11, duration: 0.22 }, 0.44)
    .to(
      selection,
      {
        z: 72,
        xPercent: 0,
        yPercent: 2,
        scale: 1,
        rotation: 0,
        duration: 0.23,
      },
      0.77,
    )
    .to(
      ".collage-editor-back, .collage-editor-mid",
      { z: 38, xPercent: 0, rotation: 0, duration: 0.23 },
      0.77,
    )
    .fromTo(
      ".collage-editor-guide",
      { opacity: 0, scaleX: 0.14 },
      { opacity: 1, scaleX: 1, duration: 0.16 },
      0.08,
    )
    .to(".collage-editor-guide", { opacity: 0, duration: 0.14 }, 0.31)
    .fromTo(
      ".collage-editor-scan",
      { opacity: 0, yPercent: -100 },
      { opacity: 1, yPercent: 0, duration: 0.12 },
      0.62,
    )
    .to(".collage-editor-scan", { y: 154, opacity: 0, duration: 0.19 }, 0.77)
    .to(
      ".collage-editor-mid img",
      { filter: "grayscale(0.25) contrast(1.7)", duration: 0.15 },
      0.65,
    )
    .to(".collage-editor-stage", { "--handoff": 1, duration: 0.17 }, 0.83);

  const steps = ["Перемещение", "Размер", "Поворот", "Слои", "Эффекты"];
  steps.forEach((step, index) => {
    const target = `[data-operation="${step}"]`;
    editor
      .to(target, { ...active, duration: 0.045 }, 0.06 + index * 0.144)
      .to(target, { ...neutral, duration: 0.045 }, 0.19 + index * 0.144);
  });
}
