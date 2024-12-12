"use client";
import { fadeIn } from "@/src/lib/animations";
import { split } from "@/src/lib/splitType";
import Image from "next/image";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function Minds() {
  useEffect(() => {
    fadeIn([".minds-header h2", ".minds-header span"], ".minds-text", "words");
    fadeIn([".minds-text p"], ".minds-text", "lines", { stagger: 0.1, delay: 0.75 });
  }, []);
  return (
    <div className='mx-20px mt-[190px] flex max-w-[1440px] sm:mx-auto'>
      <div className='mx-auto flex max-w-[1200px] flex-col items-center gap-[75px] text-center'>
        <div className='minds-text mx-[clamp(2.5rem,1.25rem+2.6042vw,4.375rem)] flex flex-col items-center gap-[14px]'>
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
        <div className='overflow-hidden rounded-[clamp(1.25rem,-0.4167rem+3.4722vw,3.75rem)]'>
          <Image
            src='/minds.png'
            alt=''
            width={1100}
            height={1400}
            className='w-[clamp(25rem,8.3333rem+34.7222vw,50rem)]'
          />
        </div>
      </div>
    </div>
  );
}
