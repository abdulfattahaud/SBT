"use client";
import { fadeIn } from "@/src/lib/animations";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Clients from "./Clients";
import { split } from "@/src/lib/splitType";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

export default function Minds() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    fadeIn([".minds-header h2"], ".minds-text", "words");
    fadeIn([".minds-text p"], ".minds-text", "lines", { stagger: 0.1, delay: 0.75 });
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      split(".image-outer-wrapper p", "lines,words");
      gsap.set([ref.current?.querySelectorAll(".image-outer-wrapper p .line")], {
        paddingBottom: "4px",
        marginBottom: "-4px",
      });
      if (!ref.current) return;
      const tl = gsap.timeline();
      tl.set(ref.current.querySelectorAll("p .line"), {
        overflow: "hidden",
      });
      tl.set(ref.current.querySelectorAll("p .line .word"), {
        opacity: 1,
      });
      ScrollTrigger.create({
        trigger: ref.current,
        // start: "top 0%",
        // end: "+=100%",
        markers: false,
        scrub: true,
        pin: true,
        // once: true,
        animation: tl,
      });
      tl.fromTo(
        ref.current.querySelector(".image-wrapper"),
        {
          width: "50%",
        },
        {
          width: "100%",
          duration: 1.5,
          ease: "expo.inOut",
        },
      ).fromTo(
        ref.current.querySelectorAll("p .line .word"),
        {
          yPercent: 100,
          // opacity: 0,
          // filter: "blur(20px)",
        },
        {
          yPercent: 0,
          // opacity: 1,
          // filter: "blur(0px)",
          ease: "expo.out",
          duration: 1.5,
          stagger: 0.05,
        },
      );
    });
    mm.add("(max-width: 767px)", () => {
      // fadeIn([".image-outer-wrapper p"], ".image-outer-wrapper p", "lines");
      split(".image-outer-wrapper p", "lines");
      gsap.fromTo(
        ".image-outer-wrapper p .line",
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
          ease: (i) => 1 - Math.pow(1 - i, 4),
          duration: 1.25,
          scrollTrigger: {
            trigger: ".image-outer-wrapper p",
            markers: false,
            start: "top 80%",
          },
        },
      );
    });
  }, []);
  return (
    <div className='relative mb-[80px]'>
      <Image
        src='/minds-bg.png'
        alt='bg'
        width={1900}
        height={2500}
        className='pointer-events-none absolute left-0 top-0 hidden size-full select-none object-cover sm:block'
      />
      <div className='relative mb-[5rem] flex flex-col px-[20px] pt-[190px]'>
        <div className='minds-text mx-auto flex max-w-[1240px] flex-col items-center gap-[4.375rem] xl:max-w-[80%]'>
          <header className='minds-header flex flex-col items-center gap-[34px]'>
            <h2 className='text-center text-[40px] leading-[93%] sm:text-start sm:text-[clamp(3.75rem,2.0833rem+3.4722vw,6.25rem)]'>
              Our Creative Minds
            </h2>
          </header>
          <p className='text-center text-[22px] leading-[120%] sm:text-[clamp(1.3125rem,0.8542rem+0.9549vw,2rem)]'>
            Our passionate innovators and tech enthusiasts are dedicated to creating visually stunning and functional
            solutions. With diverse skills and a commitment to excellence, we push the boundaries of technology and
            design to bring your vision to life
          </p>
        </div>
      </div>
      <div ref={ref} className='image-outer-wrapper relative flex w-full justify-center p-[10px] sm:p-[20px]'>
        <div className='image-wrapper relative h-[calc(100vh-40px)] w-full overflow-hidden rounded-[clamp(1.25rem,-0.4167rem+3.4722vw,3.75rem)] sm:w-1/2'>
          <Image src='/minds-bg-large.png' alt='' width={1900} height={1200} className='h-full w-full object-cover' />
        </div>
        <p className='absolute bottom-0 left-0 z-[10] px-[30px] pb-[30px] text-center text-[clamp(0.9375rem,0.52rem+1.7812vw,1.375rem)] leading-[120%] text-white sm:pb-[80px] sm:text-[32px] md:mx-[10vw] xl:text-[2rem]'>
          Our team of innovators and tech experts is driven by a passion for crafting beautiful, functional solutions.
          With a diverse skill set and unwavering dedication, we strive to redefine the limits of design and technology.
          Let us turn your ideas into reality.
        </p>
      </div>
      <Clients />
    </div>
  );
}
