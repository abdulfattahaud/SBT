"use client";
import { fadeIn } from "@/src/lib/animations";
import Image from "next/image";
import { useEffect } from "react";

const Header = () => {
  useEffect(() => {
    fadeIn([".dev-header h1"], ".dev-header", "words");
  }, []);
  return (
    <div className='relative z-[1] mb-[clamp(12.5rem,4.1667rem+17.3611vw,25rem)] px-[40px] sm:px-[80px] md:px-[160px]'>
      <header className='dev-header flex items-start justify-between pt-[30px]'>
        <h1 className='text-[clamp(3.75rem,1.75rem+4.1667vw,6.75rem)] leading-[120%] text-white'>
          {"{SMART}"}
          <br />
          DEVELOPMENT
        </h1>
        <h1 className='text-[clamp(6.25rem,3.3333rem+6.0764vw,10.625rem)] leading-[118%] text-[#FFFFFF66]'>**</h1>
      </header>
      <div className='mx-auto mt-[40px] w-max'>
        <Image
          src='/cards.png'
          alt='Cards'
          width={780}
          height={820}
          className='h-auto w-[clamp(28.75rem,15.4167rem+27.7778vw,48.75rem)]'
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

const Cards = () => {
  return (
    <div className='mb-[120px] grid grid-cols-5 grid-rows-2 gap-[25px]'>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-0.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-1.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='translate-y-[-50%] overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-8.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-2.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-3.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-4.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-5.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'></div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-6.png' alt='' width={365} height={770} className='w-full' />
      </div>
      <div className='overflow-hidden rounded-[10px] md:rounded-[40px]'>
        <Image src='/cards/image-7.png' alt='' width={365} height={770} className='w-full' />
      </div>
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
    <div id='work' className='mx-[20px] w-[calc(100%-40px)] overflow-hidden rounded-[20px] bg-black pb-[50px]'>
      <Header />
      <Cards />
      <Text />
    </div>
  );
}
