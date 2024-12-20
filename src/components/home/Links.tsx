"use client";
import { split } from "@/src/lib/splitType";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Links() {
  useEffect(() => {
    split(".text-content h3", "words");
    split(".text-content p", "words");
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const images = document.querySelectorAll(".links-wrapper img");
      const tl = gsap.timeline({
        defaults: {
          ease: (i) => 1 - Math.pow(1 - i, 4),
        },
      });
      tl.fromTo(
        images,
        {
          opacity: 0,
          y: 50,
          filter: "blur(10px)",
        },
        {
          filter: "blur(0px)",
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: {
            grid: [1, 10],
            from: 7,
            axis: "x",
            // amount: 1.5,
            each: 0.05,
          },
          ease: (i) => 1 - Math.pow(1 - i, 4),
        },
      ).fromTo(
        [".text-content h3 .word", ".text-content p .word"],
        {
          filter: "blur(10px)",
          y: 20,
          opacity: 0,
        },
        {
          filter: "blur(0px)",
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.01,
        },
        "-=.85",
      );
      ScrollTrigger.create({
        trigger: ".links-wrapper",
        start: "top 50%",
        animation: tl,
      });
    });
    mm.add("(max-width: 767px)", () => {
      const imagesTop = document.querySelectorAll(".links-wrapper-mobile-top img");
      const imagesBottom = document.querySelectorAll(".links-wrapper-mobile-bottom img");
      console.log(imagesTop);

      // const tl = gsap.timeline({
      //   defaults: {
      //     ease: (i) => 1 - Math.pow(1 - i, 4),
      //   },
      // });
      ScrollTrigger.create({
        trigger: ".links-wrapper-mobile-top",
        start: "top 50%",
        markers: false,
        animation: gsap.fromTo(
          imagesTop,
          {
            opacity: 0,
            y: 50,
            filter: "blur(10px)",
          },
          {
            filter: "blur(0px)",
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: (i) => 1 - Math.pow(1 - i, 4),
          },
        ),
      });

      gsap.fromTo(
        [".text-content h3 .word", ".text-content p .word"],
        {
          filter: "blur(10px)",
          y: 20,
          opacity: 0,
        },
        {
          filter: "blur(0px)",
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.01,
          scrollTrigger: {
            trigger: ".text-content",
            start: "top 50%",
          },
        },
      );
      gsap.fromTo(
        imagesBottom,
        {
          opacity: 0,
          y: 50,
          filter: "blur(10px)",
        },
        {
          filter: "blur(0px)",
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: (i) => 1 - Math.pow(1 - i, 4),
          scrollTrigger: {
            trigger: ".links-wrapper-mobile-bottom",
            start: "top 50%",
          },
        },
      );
    });
  }, []);
  return (
    <div className='mx-[20px] flex max-w-[1440px] flex-col items-center justify-between pb-[140px] pt-[40px] sm:mx-[40px] md:mx-[100px] lg:mx-auto xl:max-w-[80%]'>
      <div className='links-wrapper hidden grid-cols-10 gap-[clamp(0.75rem,-0.75rem+3.125vw,3rem)] sm:grid'>
        <div className='flex translate-y-[80px] flex-col gap-[50px] xl:translate-y-[5rem]'>
          <Image
            src='/links/sketch.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/figma.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
        <div className='flex translate-y-[40px] flex-col gap-[50px] xl:translate-y-[2.5rem]'>
          <Image
            src='/links/gitlab.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/linux.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
        <Image
          src='/links/blender.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[80px] rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
        />
        <Image
          src='/links/unity.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[40px] rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
        />
        <Image
          src='/links/unreal-engine-2.svg'
          alt='Discord'
          width={96}
          height={96}
          className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
        />
        <Image
          src='/links/bitcoin.svg'
          alt='Discord'
          width={96}
          height={96}
          className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
        />
        <Image
          src='/links/js.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[40px] rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
        />
        <Image
          src='/links/html5.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[80px] rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
        />
        <div className='flex translate-y-[40px] flex-col gap-[50px] xl:translate-y-[2.5rem]'>
          <Image
            src='/links/nodejs-3.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/ia-writer.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
        <div className='flex translate-y-[80px] flex-col gap-[50px] xl:translate-y-[5rem]'>
          <Image
            src='/links/adobe-illustrator.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/jetbrains-toolbox.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
      </div>
      <div className='links-wrapper-mobile links-wrapper-mobile-top grid grid-cols-3 gap-6 sm:hidden'>
        <div className='flex flex-col gap-[50px]'>
          <Image
            src='/links/bitcoin.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/unity.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
        <div className='flex translate-y-[-40px] flex-col gap-[50px]'>
          <Image
            src='/links/unreal-engine-2.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/blender.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
        <div className='flex flex-col gap-[50px]'>
          <Image
            src='/links/js.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/linux.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
      </div>
      <div className='text-content flex flex-col items-center gap-4 pb-[100px] pt-[180px] sm:gap-[40px] sm:py-[40px]'>
        <h3 className='text-[36px] font-bold'>Our Tech Arsenal</h3>
        <p className='text-center text-[22px] leading-[150%] text-[#334155] sm:max-w-[90%] sm:text-[clamp(0.75rem,-0.2397rem+2.0619vw,1.5rem)] lg:max-w-[1200px] xl:max-w-[90%]'>
          We leverage a diverse and cutting-edge tech stack to deliver innovative, scalable, and efficient solutions.
          From development frameworks to advanced tools, <br />
          we use the best technologies to bring your ideas to life.
        </p>
      </div>
      <div className='links-wrapper-mobile links-wrapper-mobile-bottom grid grid-cols-3 gap-6 sm:hidden'>
        <div className='flex flex-col gap-[50px]'>
          <Image
            src='/links/sketch.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/figma.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
        <div className='flex translate-y-[40px] flex-col gap-[50px]'>
          <Image
            src='/links/adobe-illustrator.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/ia-writer.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
        <div className='flex flex-col gap-[50px]'>
          <Image
            src='/links/jetbrains-toolbox.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
          <Image
            src='/links/gitlab.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[1.25rem4px] shadow-[0px_25px_50px_-12px_#00000040] xl:size-[6rem]'
          />
        </div>
      </div>
    </div>
  );
}
