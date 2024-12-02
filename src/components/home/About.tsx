"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const firstText = useRef<HTMLHeadingElement>(null);
  const secondText = useRef<HTMLHeadingElement>(null);
  //   const wrapper = useRef<HTMLDivElement>(null);
  let xPercent = 0;
  let direction = 1;

  const animation = () => {
    if (firstText.current !== null || secondText.current !== null) {
      if (xPercent <= -100) {
        xPercent = 0;
      }
      if (xPercent > 0) {
        xPercent = -100;
      }
      gsap.set(firstText.current, { xPercent: xPercent });
      gsap.set(secondText.current, { xPercent: xPercent });
    }

    xPercent += 0.025 * direction;
    requestAnimationFrame(animation);
  };

  useEffect(() => {
    requestAnimationFrame(animation);
    gsap.to(".slider-container", {
      scrollTrigger: {
        trigger: document.documentElement,
        start: "0",
        end: window.innerHeight,
        scrub: 0.25,
        onUpdate: (self) => {
          direction = self.direction * -1;
        },
      },
      x: "-=300",
    });
  }, []);
  return (
    <div
      className="h-screen overflow-x-hidden"
      // ref={wrapper}
    >
      <header className="flex relative text-[clamp(7.5rem,4.3317rem+6.6007vw,12.5rem)] font-extralight whitespace-nowrap">
        <div className="slider-container absolute top-0">
          <h1 ref={firstText}>Discover the Minds Behind the Innovation </h1>
          <h1 ref={secondText} className="absolute top-0 left-[100%]">
            Discover the Minds Behind the Innovation
          </h1>
        </div>
      </header>
    </div>
  );
}
