import type { ScrollTrigger } from "gsap/ScrollTrigger";
import type { MotionEngine, SceneFactory } from "./timeline";

export function animateExhibition(
  root: HTMLElement,
  gsap: MotionEngine,
  scroll: typeof ScrollTrigger,
) {
  const section = root.querySelector<HTMLElement>(".collage-gallery")!;
  let cleanup: (() => void) | undefined;

  const mount = () => {
    cleanup?.();
    cleanup = undefined;
    const track = section.querySelector<HTMLElement>(".riot-sample-grid");
    const pages = Array.from(
      section.querySelectorAll<HTMLAnchorElement>(".riot-sample"),
    );
    if (!track || pages.length < 2) {
      scroll.refresh();
      return;
    }

    section.dataset.exhibition = "";
    const distance = () => pages.at(-1)!.offsetLeft - pages[0].offsetLeft;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      timeline.fromTo(
        track,
        { x: 0 },
        { x: () => -distance(), duration: 1 },
        0,
      );
      pages.forEach((page, index) => {
        const center = index / (pages.length - 1);
        const turn = 0.44 / (pages.length - 1);
        timeline.set(
          page,
          {
            "--page-tilt": index === 0 ? "-2deg" : "-29deg",
            "--page-depth": index === 0 ? "0px" : "-185px",
          },
          0,
        );
        if (index > 0) {
          timeline.to(
            page,
            {
              "--page-tilt": "-2deg",
              "--page-depth": "65px",
              duration: turn,
            },
            center - turn,
          );
        }
        if (index < pages.length - 1) {
          timeline.to(
            page,
            {
              "--page-tilt": "37deg",
              "--page-depth": "-142px",
              duration: turn,
            },
            center,
          );
        }
      });
    }, section);

    const revealFocusedPage = (event: FocusEvent) => {
      const index = pages.indexOf(event.target as HTMLAnchorElement);
      if (index < 0 || !pages[index].matches(":focus-visible")) return;
      const top = window.scrollY + section.getBoundingClientRect().top;
      const range = section.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: top + (range * index) / (pages.length - 1),
        behavior: "instant",
      });
    };
    section.addEventListener("focusin", revealFocusedPage);
    cleanup = () => {
      section.removeEventListener("focusin", revealFocusedPage);
      context.revert();
      delete section.dataset.exhibition;
    };
    scroll.refresh();
  };

  const observer = new MutationObserver(mount);
  observer.observe(section.querySelector(".riot-samples")!, {
    childList: true,
  });
  mount();
  return () => {
    observer.disconnect();
    cleanup?.();
  };
}

export function animateFinale(scene: SceneFactory) {
  const finale = scene(".collage-finale");
  finale
    .fromTo(
      ".collage-final-debris img",
      {
        xPercent: (index: number) => [-180, 160, -140, 180][index],
        yPercent: (index: number) => [-140, -130, 170, 190][index],
        rotation: (index: number) => 80 * (index - 1.5),
        z: (index: number) => -160 - index * 64,
        opacity: 0.75,
      },
      {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        z: 150,
        scale: 0.12,
        opacity: 0,
        stagger: 0.025,
        duration: 0.37,
      },
      0,
    )
    .fromTo(
      ".collage-wordmark span",
      {
        xPercent: (index: number) => [-155, 110, -75, 235][index],
        yPercent: (index: number) => [-86, 113, -122, 94][index],
        z: (index: number) => [-200, -390, -330, -100][index],
        rotateY: (index: number) => (index - 1.5) * 55,
        rotation: (index: number) => (index - 1.5) * 30,
        scaleY: 0.52,
      },
      {
        xPercent: 0,
        yPercent: 0,
        z: 0,
        rotateY: 0,
        rotation: 0,
        scaleY: 1,
        duration: 0.32,
        stagger: 0.045,
      },
      0.11,
    )
    .to(
      ".collage-wordmark",
      {
        z: 410,
        scale: 2.45,
        xPercent: -34,
        rotateY: -18,
        opacity: 0.38,
        duration: 0.24,
      },
      0.59,
    )
    .to(
      ".collage-wordmark",
      { xPercent: -68, opacity: 0.14, duration: 0.17 },
      0.83,
    )
    .fromTo(
      ".collage-final-copy",
      { y: 58, scale: 0.87, opacity: 0.25 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.3,
      },
      0.7,
    )
    .fromTo(
      ".collage-tape",
      { xPercent: -19 },
      { xPercent: 0, duration: 1 },
      0,
    );
}
