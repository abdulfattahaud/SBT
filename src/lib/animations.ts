import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import { TargetElement } from "split-type";
import { split } from "./splitType";

const fadeIn = (items: TargetElement[], target: string | HTMLElement, splitType: any, additionalProps?: any) => {
  const elements = gsap.utils.toArray(items);
  elements.forEach((element, i) => {
    split(items[i], splitType);
  });
  const tl = gsap.timeline({
    defaults: {
      ease: (i) => 1 - Math.pow(1 - i, 4),
      duration: 1.25,
    },
  });

  const modifiedItems = items.map((item) => `${item} .${splitType.slice(0, -1)}`);

  tl.fromTo(
    modifiedItems,
    {
      opacity: 0,
      filter: "blur(15px)",
      z: -200,
      y: 40,
    },
    {
      filter: "blur(0px)",
      opacity: 1,
      z: 0,
      y: 0,
      stagger: 0.07,
      ...additionalProps,
    },
  );

  ScrollTrigger.create({
    trigger: target,
    markers: false,
    start: "top 50%",
    animation: tl,
    // toggleActions: "play reverse play reverse
  });
};
const fadeEl = (items: TargetElement[], target: string | HTMLElement, additionalProps?: any) => {
  const tl = gsap.timeline({
    defaults: {
      ease: (i) => 1 - Math.pow(1 - i, 4),
      duration: 1.25,
    },
  });
  tl.fromTo(
    items,
    {
      opacity: 0,
      filter: "blur(15px)",
      z: -200,
      y: 40,
    },
    {
      filter: "blur(0px)",
      opacity: 1,
      z: 0,
      y: 0,
      stagger: 0.07,
      ...additionalProps,
    },
  );

  ScrollTrigger.create({
    trigger: target,
    markers: false,
    start: "top 50%",
    animation: tl,
    // toggleActions: "play reverse play reverse
  });
};
export { fadeIn, fadeEl };
