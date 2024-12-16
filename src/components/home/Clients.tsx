"use client";
import Image from "next/image";
import { useEffect } from "react";
import { fadeIn } from "@/src/lib/animations";

const SliderItem = ({ img }: { img: { src: string; alt: string } }) => {
  return (
    <div className='flex h-[156px] items-center justify-center rounded-[32px] bg-black px-[clamp(3.125rem,1.0417rem+4.3403vw,6.25rem)] py-[48px]'>
      <Image src={img.src} alt={img.alt} className='max-w-[220px]' width={275} height={100} />
    </div>
  );
};

export default function Clients() {
  useEffect(() => {
    fadeIn([".clients-header h2"], ".clients-header", "words");
    fadeIn([".clients-header p"], ".clients-header", "lines", { delay: 0.5, stagger: 0.1 });
  }, []);
  return (
    <div className='mx-[20px] my-[190px] flex max-w-[1440px] sm:mx-[100px] lg:mx-auto'>
      <div className='mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[75px] text-center'>
        <header className='clients-header flex flex-col items-center gap-[50px]'>
          <h2 className='text-[clamp(3.75rem,2.0833rem+3.4722vw,6.25rem)] leading-[93%]'>Our Client</h2>
          <p className='text-[clamp(1.3125rem,0.8542rem+0.9549vw,2rem)] leading-[120%]'>
            At Step by Tech, we proudly collaborate with clients across diverse industries, turning their ideas into
            reality through innovative technology solutions. From startups to established businesses, we deliver
            excellence every step of the way
          </p>
        </header>
        <div className='grid grid-cols-3 grid-rows-2 gap-x-5 gap-y-7'>
          <SliderItem img={{ src: "/clients/zadlaw.png", alt: "" }} />
          <SliderItem img={{ src: "/clients/vidnik.png", alt: "" }} />
          <SliderItem img={{ src: "/clients/mark.png", alt: "" }} />
          <SliderItem img={{ src: "/clients/zadlaw.png", alt: "" }} />
          <SliderItem img={{ src: "/clients/vidnik.png", alt: "" }} />
          <SliderItem img={{ src: "/clients/mark.png", alt: "" }} />
        </div>
      </div>
    </div>
  );
}
