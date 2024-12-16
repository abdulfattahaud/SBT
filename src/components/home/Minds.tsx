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
    fadeIn([".minds-header h2", ".minds-header span"], ".minds-text", "words");
    fadeIn([".minds-text p"], ".minds-text", "lines", { stagger: 0.1, delay: 0.75 });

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
  }, []);
  return (
    <div className='relative'>
      <Image
        src='/minds-bg.png'
        alt='bg'
        width={1900}
        height={2500}
        className='pointer-events-none absolute left-0 top-0 size-full select-none object-cover'
      />
      <div className='relative mb-[75px] flex flex-col px-[20px] pt-[190px]'>
        <div className='minds-text mx-auto flex max-w-[1240px] flex-col items-center gap-[14px]'>
          <header className='minds-header flex flex-col items-center gap-[34px]'>
            <h2 className='text-[clamp(3.75rem,2.0833rem+3.4722vw,6.25rem)] leading-[93%]'>Our Creative Minds</h2>
            <span className='text-[clamp(1.125rem,0.875rem+0.5208vw,1.5rem)] leading-[116%]'>
              Catch up and record what’s happening with short sound clips.
            </span>
          </header>
          <p className='text-[clamp(1.3125rem,0.8542rem+0.9549vw,2rem)] leading-[120%]'>
            Our passionate innovators and tech enthusiasts are dedicated to creating visually stunning and functional
            solutions. With diverse skills and a commitment to excellence, we push the boundaries of technology and
            design to bring your vision to life
          </p>
        </div>
      </div>
      <div ref={ref} className='image-outer-wrapper relative flex w-full justify-center p-[20px]'>
        <div className='image-wrapper relative h-[calc(100vh-40px)] w-1/2 overflow-hidden rounded-[clamp(1.25rem,-0.4167rem+3.4722vw,3.75rem)]'>
          <Image src='/minds-bg-large.png' alt='' width={1900} height={1200} className='h-full w-full object-cover' />
        </div>
        <p className='absolute bottom-0 left-0 z-[10] px-[30px] pb-[80px] text-center text-[32px] leading-[120%] text-white md:mx-[10vw]'>
          Our team of innovators and tech experts is driven by a passion for crafting beautiful, functional solutions.
          With a diverse skill set and unwavering dedication, we strive to redefine the limits of design and technology.
          Let us turn your ideas into reality.
        </p>
      </div>
      <Clients />
    </div>
  );
}
