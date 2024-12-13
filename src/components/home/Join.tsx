"use client";
import { fadeIn } from "@/src/lib/animations";
import Image from "next/image";
import { useEffect } from "react";

export default function Join() {
  useEffect(() => {
    fadeIn([".join-text h2", ".join-text p"], ".join-text", "words");
  }, []);
  return (
    <div className='relative z-[1] mx-[20px] flex flex-col items-start justify-between gap-8 overflow-hidden rounded-b-[20px] bg-black px-[58px] py-[56px] text-white sm:flex-row'>
      <div className='flex-[1_0_400px] flex-col rounded-[20px] bg-[#7640FBBA] p-[clamp(1.875rem,0.625rem+2.6042vw,3.75rem)] text-white sm:max-w-[340px] md:max-w-[420px]'>
        <Image
          src='/award.svg'
          alt=''
          width={80}
          height={80}
          className='mb-[20px] size-[clamp(3.125rem,1.875rem+2.6042vw,5rem)]'
        />
        <div className='mb-[44px] flex items-center gap-4'>
          <span className='text-[44px] font-bold leading-[90%]'>W.</span>
          <span className='text-[18px] uppercase leading-[20px]'>
            best award winner
            <br /> creative agency
          </span>
        </div>
        <h2 className='mb-[18px] text-[clamp(1.25rem,0.4167rem+1.7361vw,2.5rem)] font-bold capitalize leading-[110%]'>
          We believe in quality, not quantity
        </h2>
        <ul className='mb-[40px] flex flex-col gap-[10px] text-[20px] leading-[140%]'>
          <li>+ Specialized Skills</li>
          <li>+ Client Focused</li>
          <li>+ Award Winning</li>
        </ul>
        <button className='flex items-center gap-2 rounded-[10px] bg-white px-[28px] py-[18px] text-[14px] capitalize text-black'>
          <span>get started now</span>
          <svg width='19' height='15' viewBox='0 0 19 15' fill='none' xmlns='http://www.w3.org/2000/svg'>
            <g clipPath='url(#clip0_1_643)'>
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M0.830078 8.29442L0.830078 6.82729H14.7918C14.7353 6.78216 14.6793 6.73577 14.6237 6.6881C13.421 5.65621 12.4654 4.03706 12.4654 1.66904V1.07813L13.825 1.07812V1.66904C13.825 3.54674 14.5602 4.75807 15.471 5.53948C16.407 6.3425 17.5437 6.6994 18.2836 6.77682L18.8301 6.834L18.7547 7.46531V7.69094L18.8301 8.32225L18.2836 8.37944C17.5437 8.45685 16.407 8.81376 15.471 9.61678C14.5602 10.3982 13.825 11.6095 13.825 13.4872V14.0781H12.4654V13.4872C12.4654 11.1192 13.421 9.50004 14.6237 8.46816C14.6935 8.40823 14.7641 8.35034 14.8354 8.29442H0.830078Z'
                fill='black'
              />
            </g>
            <defs>
              <clipPath id='clip0_1_643'>
                <rect width='18' height='14' fill='white' transform='translate(0.830078 0.578125)' />
              </clipPath>
            </defs>
          </svg>
        </button>
      </div>
      <div className='join-text flex max-w-[870px] flex-[0_1_800px] flex-col gap-6'>
        <h2 className='text-[clamp(2.5rem,-1.8333rem+9.0278vw,9rem)] font-light leading-[92%]'>
          Join Our
          <br />
          Client Family
        </h2>
        <p className='text-[clamp(0.875rem,0.625rem+0.5208vw,1.25rem)] leading-[140%] text-[#A1A1A1]'>
          Partner with us to transform your ideas into reality with innovative, custom-built tech solutions. Experience
          a collaborative journey that drives success and growth.
        </p>
        <button className='flex h-[62px] w-max items-center justify-between gap-4 rounded-[30px] bg-black py-2 pl-[clamp(1.375rem,0.7083rem+1.3889vw,2.375rem)] pr-[8px] text-[18px] text-base font-bold text-white'>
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
      </div>
      <Image
        src='/join-bg.png'
        alt=''
        width={1900}
        height={900}
        className='absolute left-0 top-0 z-[-1] h-full w-full'
      />
    </div>
  );
}
