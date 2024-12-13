"use client";
import { fadeIn } from "@/src/lib/animations";
import Image from "next/image";
import { useEffect } from "react";

const Header = () => {
  useEffect(() => {
    fadeIn([".dev-header h1"], ".dev-header", "words");
  }, []);
  return (
    <div className='relative z-[1] mb-[150px] px-[40px] sm:px-[80px] md:px-[160px]'>
      <header className='dev-header flex flex-col items-center justify-between gap-[12px] pt-[30px]'>
        <div className='rounded-[30px] bg-[#4D2F8C] px-[14px] py-[5px] text-[14px] font-medium text-[#E59CFF]'>
          Lorem
        </div>
        <h1 className='text-center text-[48px] leading-[116%] text-white'>
          loremloremlorem
          <br />
          loremloremloremloremlorem
        </h1>
      </header>
      <div className='mx-auto mt-[180px] flex w-max flex-col items-center justify-center text-white'>
        <p className='max-w-[520px] text-center'>
          Explore the innovative solutions we’ve crafted across diverse industries. Each project reflects our commitment
          to excellence and our passion for turning ideas into impactful realities.
        </p>
        <Image src='/pricing-background.png' alt='bg' width={740} height={840} />
        <p className='max-w-[520px] text-center text-white'>
          Explore the innovative solutions we’ve crafted across diverse industries. Each project reflects our commitment
          to excellence and our passion for turning ideas into impactful realities.
        </p>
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
    <div className='dev-footer-text mx-[20px] flex max-w-[900px] flex-col items-center gap-[clamp(1.5rem,0.4167rem+2.2569vw,3.125rem)] pb-[100px] pt-[34px] text-white sm:mx-[100px] lg:mx-auto'>
      <h3 className='text-[clamp(0.875rem,0.4583rem+0.8681vw,1.5rem)]'>Projects We’re Proud Of</h3>
      <p className='text-center text-[clamp(1rem,0.3333rem+1.3889vw,2rem)] leading-[118%]'>
        Explore the innovative solutions we’ve crafted across diverse industries. Each project reflects our commitment
        to excellence and our passion for turning ideas into impactful realities.
      </p>
    </div>
  );
};

export default function Dev() {
  return (
    <div id='work' className='mx-[20px] w-[calc(100%-40px)] overflow-hidden rounded-t-[20px] bg-black pb-[50px]'>
      <Header />
      {/* <Cards /> */}
      <Text />
    </div>
  );
}
