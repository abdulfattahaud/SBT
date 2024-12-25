"use client";
import { fadeIn } from "@/src/lib/animations";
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
    <div className='relative z-[1] mb-[1.25rem] px-[1.25rem] pt-[7.5rem] sm:px-[5rem] sm:pt-[1.875rem] md:px-[10rem]'>
      <header className='dev-header flex flex-col items-center justify-between gap-[2.125rem] sm:gap-[.75rem]'>
        <span
          className='rounded-[1.875rem] border border-[#4D2F8C] bg-transparent px-[.875rem] py-[.25rem] text-[.875rem] font-medium text-[#E59CFF]'
          style={{
            boxShadow: "0px -7px 11px 0px #A48FFF1F inset",
          }}
        >
          Empowering Your Vision with Expertise
        </span>
        <h1 className='text-center text-[1.875rem] font-medium leading-[116%] text-white sm:text-[3rem] sm:font-normal'>
          Why Choose Us
        </h1>
      </header>
      <div className='ras-wrapper mx-auto mt-[2.5rem] flex w-max max-w-full flex-col items-center justify-center text-white'>
        <p className='ras max-w-[950px] text-center text-[1.375rem] leading-[118%] sm:text-[clamp(1.375rem,0.7193rem+1.3661vw,2rem)] xl:max-w-[60rem] xl:text-[2.125rem]'>
          At Step by Tech, we combine innovation, precision, and a client-first approach to deliver exceptional
          technology solutions. Our team is dedicated to understanding your needs and turning your ideas into impactful
          realities. Choose us for expertise you can trust and results that exceed expectations.
        </p>
        <Image
          src='/pricing-background.png'
          className='hidden sm:block xl:w-[45rem]'
          alt='bg'
          width={740}
          height={840}
        />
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
    <div className='dev-footer-text mx-[1.25rem] flex max-w-[900px] flex-col items-center gap-[4.375rem] pb-[6.25rem] pt-[2.125rem] text-white sm:mx-[6.25rem] sm:gap-[clamp(1.5rem,0.4167rem+2.2569vw,3.125rem)] lg:mx-auto xl:max-w-[56rem]'>
      <h3 className='text-[1.5rem]'>Innovating Across Industries</h3>
      <p className='text-center text-[1.375rem] leading-[118%] sm:text-[clamp(1.375rem,0.7193rem+1.3661vw,2rem)] xl:text-[2rem]'>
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
    // rem being added to the page after the content loads and the page is rendered
    gsap.config({ force3D: true });
    // const mm = gsap.matchMedia()
    // mm.add('(min-width: 2000px)', () => {})
    // const scrollAmount = lastImageRef.current!.width / 16 / 2;
    setTimeout(() => {
      console.log("created ");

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
            x: -lastImageRef.current!.width - 50,
            ease: (i) => 1 - Math.pow(1 - i, 4),
            // duration: 2,
          },
        ),
      });
    }, 1000);
  }, [lastImageRef, ref]);

  return (
    <div
      ref={ref}
      className='cards-wrapper relative z-[1] mx-[30px] hidden w-full overflow-hidden sm:block xl:mx-[1.875rem]'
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
      className='mx-1 w-[calc(100%-0.5rem)] overflow-hidden rounded-t-[1.25rem] bg-black pb-[3.125rem] sm:mx-[1.25rem] sm:w-[calc(100%-2.5rem)]'
    >
      <Header />
      {/* <Cards /> */}
      <Image src='/pricing-background.png' className='blok sm:hidden' alt='bg' width={740} height={840} />
      <Cards />
      <Text />
    </div>
  );
}
