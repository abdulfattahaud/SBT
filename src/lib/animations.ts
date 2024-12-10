import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";

const textFadeUp = async (e: unknown[], trigger: HTMLElement | null) => {
  return new Promise((resolve) => {
    const tl = gsap.timeline();
    tl.fromTo(
      e,
      {
        //   opacity: 0,
        filter: "blur(10px)",
        y: 100,
      },
      {
        filter: "blur(0px)",
        duration: 1,
        //   opacity: 1,
        y: 0,
        stagger: 0.07,
        ease: (i) => 1 - Math.pow(1 - i, 4),
        onComplete: () => {
          resolve(true);
        },
      },
    );
    ScrollTrigger.create({
      trigger: trigger,
      animation: tl,
      start: "top 80%",
      toggleActions: "play none none none",
    });
  });
};

const textFadeInPreset = (e: unknown[]) => {
  gsap.set(e, {
    transformOrigin: "center",
    transformStyle: "preserve-3d",
    perspective: 500,
    filter: "blur(10px)",
    z: -100,
    opacity: 0,
  });
};

const textFadeIn = (e: unknown[], trigger: HTMLElement | null) => {
  const tl = gsap.timeline();

  tl.fromTo(
    e,
    {
      //   opacity: 0,
      filter: "blur(10px)",
      z: -100,
    },
    {
      filter: "blur(0px)",
      duration: 1,
      opacity: 1,
      z: 0,
      stagger: 0.07,
      ease: (i) => 1 - Math.pow(1 - i, 4),
    },
  );
  ScrollTrigger.create({
    trigger: trigger,
    animation: tl,
    start: "top 80%",
    toggleActions: "play none none none",
  });
};

export { textFadeUp, textFadeIn, textFadeInPreset };
