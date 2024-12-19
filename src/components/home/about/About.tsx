"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import ProjectsSlider from "./ProjectsSlider";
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
      className='text-row relative mb-[80px] mt-[50px] inline-block w-full px-[10px] sm:mb-[150px] sm:mt-0 sm:px-[40px]'
      // ref={wrapper}
      id='about-us'
    >
      <MarqueText />
      <AboutText />
      <Company />
      <ProjectsSlider />
    </div>
  );
}
