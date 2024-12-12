"use client";
// import Image from "next/image";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/all";
import { useLenis } from "lenis/react";
gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  gsap.config({ force3D: true });
  const lenis = useLenis();

  const menuIn = () => {
    const tl = gsap.timeline();
    tl.set("html", {
      overflow: "hidden",
    });
    tl.add("start", 0);
    tl.to(
      ".menu-col",
      {
        y: 0,
        // duration: ,
        duration: 1,
        ease: "expo.inOut",
        stagger: 0.05,
        onComplete: () => {
          tl.set(".menu-screen", {
            pointerEvents: "auto",
            // opacity: 1,
          });
        },
      },
      "start",
    )
      .to(
        ".close-but",
        {
          scale: 1,
          // duration: 1.6,
          ease: "expo.inOut",
        },
        "start+=.25",
      )
      .to(
        ".text-head",
        {
          clipPath: "polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)",
          duration: 0.5,
          ease: "expo.in",
        },
        "start+=0.5",
      )
      .to(
        "li span",
        {
          yPercent: 0,
          ease: "expo.out",
          stagger: 0.1,
          duration: 0.5,
        },
        "start+=0.5",
      )
      .to(
        ".award-section",
        {
          clipPath: "polygon(0% 100%, 0% 0%, 100% 0%, 100% 100%)",
          ease: "expo.inOut",
        },
        "start+=0.75",
      );
  };
  const menuOut = () => {
    const tl = gsap.timeline();
    tl.set("html", {
      overflow: "auto",
    });
    tl.set(".menu-screen", {
      pointerEvents: "none",
    });
    tl.add("start", 0);
    tl.to(
      ".award-section",
      {
        clipPath: "polygon(0% 0%, 0% 0%, 100% 0%, 100% 0%)",
        ease: "expo.inOut",
        duration: 0.5,
      },
      "start",
    )
      .to(
        ".text-head",
        {
          clipPath: "polygon(0% 0%, 0% 100%, 0% 100%, 0% 0%)",
          duration: 0.5,
          ease: "expo.out",
        },
        "start",
      )
      .to(
        "li span",
        {
          yPercent: -100,
          ease: "expo.in",
          stagger: 0.05,
          duration: 0.5,
        },
        "start",
      )
      .to(
        ".close-but",
        {
          scale: 0,
          // duration: 1.6,
          ease: "expo.inOut",
        },
        "start",
      )
      .to(
        ".menu-col",
        {
          y: "-100%",
          // duration: ,
          duration: 1.6,
          ease: "expo.inOut",
          stagger: 0.05,
        },
        "start+=0.25",
      );
  };

  const scrollTo = (id: string | number) => {
    menuOut();
    setTimeout(() => {
      lenis?.scrollTo(id, {
        lerp: 0.1,
        duration: 1,
        easing: (i) => 1 - Math.pow(1 - i, 4),
      });
    }, 1000);
  };

  useEffect(() => {
    const tl = gsap.timeline();
    tl.set(".award-section", {
      clipPath: "polygon(0% 0%, 0% 0%, 100% 0%, 100% 0%)",
    })
      .set(".menu-col", {
        y: "-100%",
      })
      .set(".text-head", {
        clipPath: "polygon(0% 0%, 0% 100%, 0% 100%, 0% 0%)",
      })
      .set("li span", {
        yPercent: -100,
      })
      .set(".close-but", {
        scale: 0,
      })
      .set(".menu-screen", {
        pointerEvents: "none",
        // opacity: 0,
      });
    const main: HTMLElement = document.querySelector("body")!;
    ScrollTrigger.create({
      start: "top -30%",
      markers: false,
      onUpdate: () => {
        main.classList.add("scrolled");
      },
      onLeaveBack: () => {
        main.classList.remove("scrolled");
      },
    });
  }, []);
  return (
    <div>
      <div className='fixed right-[48px] top-[48px] z-[100]'>
        <button
          onClick={() => menuIn()}
          className='menu-open flex size-[clamp(3.125rem,0.625rem+5.2083vw,6.875rem)] scale-0 items-center justify-center rounded-full bg-[#854CFF]'
        >
          <svg
            className='size-[clamp(1.25rem,0.5rem+1.5625vw,2.375rem)]'
            width='37'
            height='37'
            viewBox='0 0 37 37'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M2.22677 35.1731L35.5725 1.82732M35.5725 1.82732C31.3693 6.03056 20.5174 11.9917 10.736 2.21028M35.5725 1.82732C31.3693 6.03056 25.4081 16.8824 35.1896 26.6638'
              stroke='white'
              strokeWidth='4'
            />
          </svg>
        </button>
      </div>
      <div className='pointer-events-none fixed left-0 top-0 z-[1000] grid h-screen w-full grid-cols-4 *:border *:border-[#FFFFFF54] *:bg-white'>
        <div className='menu-col'></div>
        <div className='menu-col'></div>
        <div className='menu-col'></div>
        <div className='menu-col'></div>
      </div>
      <div className='menu-screen fixed left-0 top-0 z-[1001] flex h-screen w-full gap-[clamp(1.25rem,-1.25rem+5.2083vw,5rem)] pl-[clamp(1.875rem,-0.625rem+5.2083vw,5.625rem)] pr-[clamp(1.25rem,0.4167rem+1.7361vw,2.5rem)] pt-[110px]'>
        <button
          onClick={() => menuOut()}
          className='close-but flex size-[clamp(3.125rem,0.625rem+5.2083vw,6.875rem)] items-center justify-center rounded-full bg-[#854CFF]'
        >
          <svg
            // className='size-[clamp(1.25rem,0.5rem+1.5625vw,2.375rem)]'
            width='89'
            height='88'
            viewBox='0 0 89 88'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <line x1='23.3501' y1='21.4543' x2='63.9127' y2='68.3522' stroke='white' stroke-width='4' />
            <line x1='68.7379' y1='24.497' x2='22.3262' y2='65.615' stroke='white' stroke-width='4' />
          </svg>
        </button>
        <div className='flex flex-1 justify-between gap-[20px]'>
          <div className='flex flex-col gap-[46px]'>
            <div className='text-head flex items-center gap-4'>
              <span className='text-[12px]'>Navigation</span>
              <span className='h-[1px] w-[85px] bg-black'></span>
            </div>
            <ul className='flex cursor-pointer flex-col gap-4 text-[clamp(2.5rem,1.5rem+2.0833vw,4rem)] font-light leading-[100%]'>
              <li onClick={() => scrollTo(0)} className='overflow-hidden leading-[100%]'>
                <span className='block leading-[100%]'>Home</span>
              </li>
              <li onClick={() => scrollTo("#about-us")} className='overflow-hidden leading-[100%]'>
                <span className='block leading-[100%]'>About Us</span>
              </li>
              <li onClick={() => scrollTo("#services")} className='overflow-hidden leading-[100%]'>
                <span className='block leading-[100%]'>Services</span>
              </li>
              <li onClick={() => scrollTo("#work")} className='overflow-hidden leading-[100%]'>
                <span className='block leading-[100%]'>Work</span>
              </li>
            </ul>
          </div>
          <div className='flex flex-col gap-3'>
            <div className='text-head flex items-center gap-4'>
              <span className='pl-4 text-[12px] uppercase'>Lorem Ipusum</span>
              <span className='h-[1px] w-[85px] bg-black'></span>
            </div>
            <div className='award-section flex-col overflow-hidden rounded-[20px] bg-[#7640FBBA] p-[clamp(1.875rem,0.625rem+2.6042vw,3.75rem)] text-white sm:max-w-[420px]'>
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
          </div>
        </div>
      </div>
    </div>
  );
}
