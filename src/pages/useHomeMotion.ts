import { useEffect, type RefObject } from "react";

const cinematic =
  "(min-width: 900px) and (min-height: 640px) and (any-pointer: fine)";

export function useHomeMotion(home: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = home.current;
    if (!root) return;

    const preference = matchMedia(cinematic);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function enable() {
      const full = preference.matches;
      if (!root || reduced.matches || cleanup) return;
      const [{ gsap }, { ScrollTrigger }, smoothScroll] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        full ? import("lenis") : null,
      ]);
      if (disposed || reduced.matches || full !== preference.matches || cleanup)
        return;
      gsap.registerPlugin(ScrollTrigger);

      if (!smoothScroll) {
        const context = gsap.context(() => {
          gsap.to("[data-flight-layer]", {
            xPercent: (index: number) =>
              (index % 2 ? 18 : -16) * (1 + index / 8),
            yPercent: (index: number) => (index - 3) * 6,
            z: (index: number) => `+=${16 + index * 6}`,
            rotation: (index: number) => (index - 3) * 4,
            ease: "none",
            scrollTrigger: {
              trigger: ".riot-hero",
              start: "top top",
              end: "bottom 35%",
              scrub: true,
            },
          });
          gsap.utils
            .toArray<HTMLElement>(
              ".collage-board, .collage-editor-art, .collage-wordmark",
            )
            .forEach((art) => {
              gsap.from(art, {
                rotateY: -10,
                scale: 0.94,
                ease: "none",
                scrollTrigger: {
                  trigger: art.parentElement,
                  start: "top bottom",
                  end: "center center",
                  scrub: true,
                },
              });
            });
        }, root);
        cleanup = () => context.revert();
        ScrollTrigger.refresh();
        return;
      }

      const { default: Lenis } = smoothScroll;
      root.dataset.motion = "cinematic";

      const context = gsap.context(() => {
        const scene = (trigger: string) =>
          gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.45,
            },
          });

        const flight = scene(".collage-flight");
        flight
          .to(
            ".collage-camera",
            {
              xPercent: -34,
              yPercent: 12,
              z: 180,
              rotateY: -14,
              duration: 0.54,
            },
            0,
          )
          .to(
            ".riot-hero-copy",
            { xPercent: -18, skewY: -5, opacity: 0, duration: 0.32 },
            0.08,
          )
          .to(
            "[data-flight-layer]",
            {
              xPercent: (index: number) =>
                index % 2 ? 80 + index * 12 : -125 - index * 12,
              yPercent: (index: number) => (index - 3) * 32,
              z: (index: number) => 120 + index * 78,
              rotation: (index: number) => (index - 3) * 21,
              duration: 0.73,
              stagger: 0.025,
            },
            0.06,
          )
          .fromTo(
            ".collage-depth",
            {
              z: -310,
              xPercent: 15,
              clipPath: "polygon(0 46%, 100% 56%, 100% 63%, 0 52%)",
              autoAlpha: 0,
            },
            {
              z: 0,
              xPercent: 0,
              autoAlpha: 1,
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 0.4,
            },
            0.39,
          )
          .to(".collage-opening", { "--tear": "18%", duration: 0.19 }, 0.81);

        const blocks = [
          ".collage-block-text",
          ".collage-block-photo",
          ".collage-block-gif",
          ".collage-block-music",
          ".collage-block-link",
          ".collage-block-mark",
        ];
        const positions = [
          [-40, 35, -11, 34],
          [2, -33, 12, 72],
          [-38, 6, 9, 94],
          [14, -5, -12, 114],
          [65, -38, 12, 42],
          [58, -75, 23, 140],
        ];
        const assembly = scene(".collage-assembly");
        blocks.forEach((block, index) => {
          const [xPercent, yPercent, rotation, z] = positions[index];
          assembly
            .fromTo(
              block,
              {
                xPercent: index % 2 ? 170 : -160,
                yPercent: index < 3 ? -80 : 115,
                z: -480 - index * 55,
                rotateY: index % 2 ? 70 : -65,
                rotation: index * 8 - 30,
              },
              {
                xPercent: 0,
                yPercent: 0,
                z: 0,
                rotation: 0,
                rotateY: 0,
                duration: 0.39,
              },
              index * 0.035,
            )
            .to(block, { xPercent, yPercent, z, rotation, duration: 0.4 }, 0.6);
        });
        assembly
          .fromTo(
            ".collage-board",
            { rotateY: -24, rotateX: 16 },
            { rotateY: 5, rotateX: 4, duration: 1 },
            0,
          )
          .to(
            ".collage-board-grid",
            { opacity: 0.12, scale: 1.14, duration: 0.36 },
            0.62,
          );

        const editor = scene(".collage-editor");
        editor
          .fromTo(
            ".collage-editor-art",
            { rotateY: -32, rotateX: 25, z: -200 },
            { rotateY: 10, rotateX: 12, z: 0, duration: 1 },
            0,
          )
          .fromTo(
            ".collage-editor-back",
            { z: 0 },
            { z: 46, xPercent: -16, duration: 0.78 },
            0.12,
          )
          .fromTo(
            ".collage-editor-mid",
            { z: 1 },
            { z: 112, xPercent: 16, rotation: 13, duration: 0.74 },
            0.17,
          )
          .fromTo(
            ".collage-editor-front, .collage-editor-selection",
            { z: 2, scale: 0.8 },
            {
              z: 166,
              xPercent: 28,
              yPercent: -34,
              scale: 1.23,
              rotation: -12,
              duration: 0.72,
            },
            0.28,
          )
          .to(
            ".collage-editor-mid img",
            {
              filter: "grayscale(0.35) sepia(0.35) contrast(1.45)",
              duration: 0.28,
            },
            0.55,
          );

        gsap.fromTo(
          ".collage-gallery",
          { "--print-depth": 1 },
          {
            "--print-depth": 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".collage-gallery",
              start: "top bottom",
              end: "center center",
              scrub: 0.4,
            },
          },
        );

        const finale = scene(".collage-finale");
        finale
          .fromTo(
            ".collage-wordmark span",
            {
              xPercent: (index: number) => [-200, 190, -65, 340][index],
              yPercent: (index: number) => [-90, 150, -150, 94][index],
              z: (index: number) => [-300, -650, -460, -120][index],
              rotateY: (index: number) => (index - 1.5) * 55,
              rotation: (index: number) => (index - 1.5) * 30,
              scaleY: 0.5,
            },
            {
              xPercent: 0,
              yPercent: 0,
              z: 0,
              rotateY: 0,
              rotation: 0,
              scaleY: 1,
              duration: 0.78,
              stagger: 0.055,
            },
            0,
          )
          .fromTo(
            ".collage-tape",
            { xPercent: -19 },
            { xPercent: 0, duration: 1 },
            0,
          );
      }, root);

      // Smooth wheel input only inside cinematic sections. Scrollbars, touch,
      // keyboard navigation and every editor/gallery gesture use native scrolling.
      const lenis = new Lenis({
        anchors: false,
        virtualScroll: ({ event }) => {
          const target = event.target;
          const smooth =
            event.type === "wheel" &&
            !event.ctrlKey &&
            target instanceof Element &&
            !!target.closest(
              ".collage-flight, .collage-assembly, .collage-editor, .collage-finale",
            ) &&
            !target.closest("a, button, input");
          if (!smooth) stopSmoothWheel();
          return smooth;
        },
        stopInertiaOnNavigate: true,
      });
      function stopSmoothWheel() {
        if (lenis.isScrolling === "smooth") {
          lenis.stop();
          lenis.start();
        }
      }
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      const opening = root.querySelector<HTMLElement>(".collage-opening")!;
      const steer = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const bounds = opening.getBoundingClientRect();
        opening.style.setProperty(
          "--pointer-x",
          String((event.clientX - bounds.left) / bounds.width - 0.5),
        );
        opening.style.setProperty(
          "--pointer-y",
          String((event.clientY - bounds.top) / bounds.height - 0.5),
        );
      };
      const reset = () => {
        opening.style.removeProperty("--pointer-x");
        opening.style.removeProperty("--pointer-y");
      };
      opening.addEventListener("pointermove", steer, { passive: true });
      opening.addEventListener("pointerleave", reset);
      root.addEventListener("click", stopSmoothWheel, true);
      window.addEventListener("keydown", stopSmoothWheel, true);
      cleanup = () => {
        opening.removeEventListener("pointermove", steer);
        opening.removeEventListener("pointerleave", reset);
        root.removeEventListener("click", stopSmoothWheel, true);
        window.removeEventListener("keydown", stopSmoothWheel, true);
        reset();
        gsap.ticker.remove(tick);
        lenis.destroy();
        context.revert();
        delete root.dataset.motion;
      };
      ScrollTrigger.refresh();
    }

    const sync = () => {
      cleanup?.();
      cleanup = undefined;
      if (!reduced.matches) {
        void enable().catch((error: unknown) =>
          console.error("ZIN homepage animation unavailable", error),
        );
      }
    };
    sync();
    preference.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      disposed = true;
      preference.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      cleanup?.();
    };
  }, [home]);
}
