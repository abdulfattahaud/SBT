"use client";
import { fadeIn } from "@/src/lib/animations";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useEffect } from "react";

export default function Join() {
  const lenis = useLenis();
  useEffect(() => {
    fadeIn([".join-text h2", ".join-text p"], ".join-text", "words");
  }, []);
  return (
    <div className='relative z-[1] mx-1 flex h-max flex-col items-start justify-between gap-8 overflow-hidden rounded-b-[1.25rem] bg-black pt-[3.5rem] text-white sm:mx-[1.25rem] sm:h-[80vh] sm:flex-row sm:px-[3.625rem]'>
      <div className='flex flex-col gap-[2.5rem] px-[1.125rem] sm:hidden'>
        <h2 className='text-[3.125rem] leading-[100%]'>
          Join Our
          <br />
          Client Family
        </h2>
        <p className='text-[20px] leading-[140%] text-[#A1A1A1]'>
          Partner with us to transform your ideas into reality with innovative, custom-built tech solutions. Experience
          a collaborative journey that drives success and growth.
        </p>
      </div>
      <div className='mx-3 flex-[1_0_400px] flex-col rounded-[1.25rem] bg-[#7640FBBA] p-[clamp(1.875rem,0.625rem+2.6042vw,3.75rem)] text-white sm:max-w-[270px] md:max-w-[420px] xl:max-w-[26.25rem]'>
        <Image
          src='/award.svg'
          alt=''
          width={80}
          height={80}
          className='mb-[20px] size-[clamp(3.125rem,1.875rem+2.6042vw,5rem)]'
        />
        <h2 className='mb-[18px] text-[clamp(1.25rem,0.4167rem+1.7361vw,2.5rem)] font-bold capitalize leading-[110%] xl:text-[2.6rem]'>
          We believe in quality, not quantity
        </h2>
        <ul className='mb-[2.5rem] flex flex-col gap-[0.625rem] text-[1.25rem] leading-[140%]'>
          <li>+ Specialized Skills</li>
          <li>+ Client Focused</li>
          <li>+ Award Winning</li>
        </ul>
      </div>
      <div className='join-text hidden flex-[0_1_570px] flex-col gap-6 sm:flex xl:flex-[0_1_45rem]'>
        <h2 className='text-[clamp(2.5rem,-1.8333rem+9.0278vw,9rem)] font-light leading-[92%]'>
          Join Our
          <br />
          Client Family
        </h2>
        <p className='text-[#A1A1A1 text-[clamp(0.75rem,0.0902rem+1.3746vw,1.25rem)] leading-[140%] xl:max-w-[70%]'>
          Partner with us to transform your ideas into reality with innovative, custom-built tech solutions. Experience
          a collaborative journey that drives success and growth.
        </p>
        <button
          onClick={() => {
            document.body.classList.add("submit-modal-open");
            document.body.classList.add("overflow-hidden");
            document.body.setAttribute("data-lenis-prevent", "true");
            lenis?.start();
          }}
          className='flex h-[3.875rem] w-max items-center justify-between gap-4 rounded-[1.875rem] bg-black py-2 pl-[clamp(1.375rem,0.7083rem+1.3889vw,2.375rem)] pr-[0.5rem] text-[1.125rem] text-base font-bold text-white'
        >
          <span className='capitalize'>Become a client</span>
          <div className='flex h-full items-center justify-center rounded-full bg-white px-[1.625rem]'>
            <svg
              className='h-[0.875rem] w-4'
              width='17'
              height='14'
              viewBox='0 0 17 14'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M16.8456 1.63536C16.8456 1.16223 16.3418 0.778675 15.7204 0.778675L5.59354 0.778675C4.9721 0.778675 4.46833 1.16223 4.46833 1.63536C4.46833 2.1085 4.9721 2.49205 5.59354 2.49205H14.5952V9.34557C14.5952 9.8187 15.0989 10.2023 15.7204 10.2023C16.3418 10.2023 16.8456 9.8187 16.8456 9.34557L16.8456 1.63536ZM2.21654 13.1282L16.516 2.24113L14.9247 1.02959L0.625259 11.9167L2.21654 13.1282Z'
                fill='black'
              />
            </svg>
          </div>
        </button>
      </div>
      <button
        onClick={() => {
          document.body.classList.add("submit-modal-open");
          document.body.classList.add("overflow-hidden");
          document.body.setAttribute("data-lenis-prevent", "true");
          lenis?.start();
        }}
        className='mx-auto mb-[50px] flex h-[62px] w-max items-center justify-between gap-4 rounded-[30px] border border-[#323232] bg-black py-2 pl-[clamp(1.375rem,0.7083rem+1.3889vw,2.375rem)] pr-[8px] text-[18px] text-base font-bold text-white sm:hidden'
      >
        <span className='capitalize'>Become a client</span>
        <div className='flex h-full items-center justify-center rounded-full bg-white px-[25px]'>
          <svg width='17' height='14' viewBox='0 0 17 14' fill='none' xmlns='http://www.w3.org/2000/svg'>
            <path
              d='M16.8456 1.63536C16.8456 1.16223 16.3418 0.778675 15.7204 0.778675L5.59354 0.778675C4.9721 0.778675 4.46833 1.16223 4.46833 1.63536C4.46833 2.1085 4.9721 2.49205 5.59354 2.49205H14.5952V9.34557C14.5952 9.8187 15.0989 10.2023 15.7204 10.2023C16.3418 10.2023 16.8456 9.8187 16.8456 9.34557L16.8456 1.63536ZM2.21654 13.1282L16.516 2.24113L14.9247 1.02959L0.625259 11.9167L2.21654 13.1282Z'
              fill='black'
            />
          </svg>
        </div>
      </button>
      <Image
        src='/join-bg.png'
        alt=''
        width={1900}
        height={900}
        className='left-0 top-0 z-[-1] h-full w-full sm:absolute'
      />
    </div>
  );
}
