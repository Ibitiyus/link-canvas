import { useEffect, type RefObject } from "react";
import { animateCompact } from "./home-motion/compact";
import { makeScene } from "./home-motion/timeline";
import { animateFlight } from "./home-motion/flight";
import { animateAssembly, animateEditor } from "./home-motion/workbench";
import { animateExhibition, animateFinale } from "./home-motion/exhibition";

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
        const context = gsap.context(() => animateCompact(gsap), root);
        cleanup = () => context.revert();
        ScrollTrigger.refresh();
        return;
      }

      const { default: Lenis } = smoothScroll;
      root.dataset.motion = "cinematic";

      const context = gsap.context(() => {
        const scene = (selector: string) => makeScene(gsap, selector);
        animateFlight(scene);
        animateAssembly(scene);
        animateEditor(scene);
        gsap.fromTo(
          ".raw-playground .raw-section-heading",
          {
            x: -18,
            skewY: -2,
          },
          {
            x: 0,
            skewY: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#playground",
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          },
        );
        animateFinale(scene);
      }, root);
      const unmountExhibition = animateExhibition(root, gsap, ScrollTrigger);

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
        unmountExhibition();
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
