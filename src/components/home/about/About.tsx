"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import ProjectsSlider from "./ProjectsSlider";
import { useLenis } from "lenis/react";
import { split } from "@/src/lib/splitType";
import { fadeIn } from "@/src/lib/animations";
import MarqueText from "./MarqueText";
import AboutText from "./AboutText";
import Company from "./Company";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  gsap.config({ force3D: true });
  gsap.defaults({ ease: "none" });

  useEffect(() => {
    fadeIn([".company .header-1 h3", ".company .header-1 p"], ".company .header-1", "words");
    fadeIn([".company .header-2 h3", ".company .header-2 p"], ".company .header-2", "words");
    fadeIn(
      [".col-box:nth-child(1) .text-wrapper h4", ".col-box:nth-child(1) .text-wrapper p"],
      ".col-box:nth-child(1)",
      "words",
    );
    fadeIn(
      [".col-box:nth-child(2) .text-wrapper h4", ".col-box:nth-child(2) .text-wrapper p"],
      ".col-box:nth-child(2)",
      "words",
    );
    fadeIn(
      [".col-box:nth-child(3) .text-wrapper h4", ".col-box:nth-child(3) .text-wrapper p"],
      ".col-box:nth-child(3)",
      "words",
    );
    fadeIn(
      [".col-box:nth-child(4) .text-wrapper h4", ".col-box:nth-child(4) .text-wrapper p"],
      ".col-box:nth-child(4)",
      "words",
    );
    fadeIn([".bottom-text"], ".bottom-text", "lines");
  }, []);

  return (
    <div
      className='text-row relative inline-block w-full px-[40px]'
      // ref={wrapper}
      id='about-us'
    >
      <Image
        src='/about-circles.png'
        alt=''
        width={1900}
        height={900}
        className='pointer-events-none absolute left-0 top-0 size-full select-none object-cover'
      />
      <MarqueText />
      <AboutText />
      <Company />
      <ProjectsSlider />
    </div>
  );
}
