"use client";
import { fadeIn } from "@/src/lib/animations";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Header = () => {
  useEffect(() => {
    fadeIn([".dev-header h1"], ".dev-header", "words");
    fadeIn([".dev-header span"], ".dev-header", "lines");
    fadeIn([".ras"], ".ras-wrapper", "lines");
  }, []);
  return (
    <div className='relative z-[1] mb-[20px] px-[20px] pt-[120px] sm:px-[80px] sm:pt-[30px] md:px-[160px]'>
      <header className='dev-header flex flex-col items-center justify-between gap-[34px] sm:gap-[12px]'>
        <span
          className='rounded-[30px] border border-[#4D2F8C] bg-transparent px-[14px] py-[5px] text-[14px] font-medium text-[#E59CFF]'
          style={{
            boxShadow: "0px -7px 11px 0px #A48FFF1F inset",
          }}
        >
          Empowering Your Vision with Expertise
        </span>
        <h1 className='text-center text-[30px] font-medium leading-[116%] text-white sm:text-[48px] sm:font-normal'>
          Why Choose Us
        </h1>
      </header>
      <div className='ras-wrapper mx-auto mt-[40px] flex w-max max-w-full flex-col items-center justify-center text-white'>
        <p className='ras max-w-[950px] text-center text-[22px] leading-[118%] sm:text-[clamp(1.375rem,0.7193rem+1.3661vw,2rem)] xl:text-[34px]'>
          At Step by Tech, we combine innovation, precision, and a client-first approach to deliver exceptional
          technology solutions. Our team is dedicated to understanding your needs and turning your ideas into impactful
          realities. Choose us for expertise you can trust and results that exceed expectations.
        </p>
        <Image src='/pricing-background.png' className='hidden sm:block' alt='bg' width={740} height={840} />
      </div>
      <Image
        src='/bg-vector.svg'
        alt='vector'
        width={1920}
        height={1220}
        className='absolute left-0 top-0 z-[-1] w-full'
      />
    </div>
  );
};

const Text = () => {
  useEffect(() => {
    fadeIn([".dev-footer-text h3", ".dev-footer-text p"], ".dev-footer-text", "lines");
  }, []);
  return (
    <div className='dev-footer-text mx-[20px] flex max-w-[900px] flex-col items-center gap-[70px] pb-[100px] pt-[34px] text-white sm:mx-[100px] sm:gap-[clamp(1.5rem,0.4167rem+2.2569vw,3.125rem)] lg:mx-auto'>
      <h3 className='text-[24px] sm:text-[clamp(0.875rem,0.4583rem+0.8681vw,1.5rem)]'>Innovating Across Industries</h3>
      <p className='text-center text-[22px] leading-[118%] sm:text-[clamp(1.375rem,0.7193rem+1.3661vw,2rem)] xl:text-[34px]'>
        Explore the innovative solutions we’ve crafted across diverse industries. Each project reflects our commitment
        to excellence and our passion for turning ideas into impactful realities.
      </p>
    </div>
  );
};

const Cards = () => {
  const ref = useRef<HTMLDivElement>(null);
  const lastImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!lastImageRef.current || !ref.current) return;
    gsap.config({ force3D: true });
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top center",
      end: "bottom center",
      scrub: 1,
      markers: false,
      animation: gsap.fromTo(
        ".cards",
        {
          x: 0,
        },
        {
          x: -lastImageRef.current!.width + 100,
          ease: (i) => 1 - Math.pow(1 - i, 4),
          // duration: 2,
        },
      ),
    });
  }, [lastImageRef, ref]);

  return (
    <div
      ref={ref}
      className='cards-wrapper relative z-[1] mx-[30px] w-full overflow-hidden'
      style={{
        transform: "translate3d(0px, -100px, 0px)",
      }}
    >
      <div className='cards flex w-max gap-4'>
        <Image
          src='/slider/01.svg'
          alt=''
          width={800}
          height={500}
          className='h-[clamp(18.75rem,10.4167rem+17.3611vw,31.25rem)] w-auto'
        />
        <Image
          src='/slider/02.svg'
          alt=''
          width={800}
          height={500}
          className='h-[clamp(18.75rem,10.4167rem+17.3611vw,31.25rem)] w-auto'
        />
        <Image
          ref={lastImageRef}
          src='/slider/03.svg'
          alt=''
          width={500}
          height={500}
          className='h-[clamp(18.75rem,10.4167rem+17.3611vw,31.25rem)] w-auto'
        />
      </div>
    </div>
  );
};

export default function Dev() {
  return (
    <div
      id='work'
      className='mx-1 w-[calc(100%-8px)] overflow-hidden rounded-t-[20px] bg-black pb-[50px] sm:mx-[20px] sm:w-[calc(100%-40px)]'
    >
      <Header />
      {/* <Cards /> */}
      <Image src='/pricing-background.png' className='blok sm:hidden' alt='bg' width={740} height={840} />
      <Cards />
      <Text />
    </div>
  );
}
