"use client";
// import Image from "next/image";
import { gsap } from "gsap";
import Image from "next/image";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/all";
import { useLenis } from "lenis/react";
import Link from "next/link";
gsap.registerPlugin(ScrollTrigger);

export const menuIn = () => {
  const tl = gsap.timeline();
  // lenis?.stop();
  tl.add("start", 0);
  tl.to(
    ".menu-screen-wrapper",
    {
      pointerEvents: "auto",
      opacity: 1,
      duration: 0.5,
      ease: "expo.inOut",
    },
    "start",
  )
    .to(
      ".menu-screen",
      {
        x: 0,
        duration: 1,
        ease: "expo.inOut",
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
      "start+=.5",
    )
    .to(
      ".text-head",
      {
        clipPath: "polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)",
        duration: 0.5,
        ease: "expo.in",
      },
      "start+=.75",
    )
    .to(
      ".items-list li span",
      {
        y: 0,
        ease: "expo.out",
        stagger: 0.1,
        duration: 0.75,
      },
      "start+=.75",
    )
    .to(
      ".items-list li svg",
      {
        y: 0,
        ease: "expo.out",
        stagger: 0.1,
        duration: 0.5,
      },
      "start+=.75",
    )
    .to(
      ".award-section",
      {
        clipPath: "polygon(0% 100%, 0% 0%, 100% 0%, 100% 100%)",
        ease: "expo.inOut",
      },
      "start+=1",
    );
};

export default function Header() {
  gsap.config({ force3D: true });
  const lenis = useLenis();

  const menuOut = () => {
    const tl = gsap.timeline();
    tl.add("start", 0);
    tl.to(
      ".menu-screen",
      {
        x: "100%",
        duration: 1,
        ease: "expo.inOut",
      },
      "start",
    )
      .to(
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
        [".items-list li span", ".items-list li svg"],
        {
          y: "-3.875rem",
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
          onComplete: () => {
            lenis?.start();
            gsap.set(".menu-screen-wrapper", { pointerEvents: "none" });
          },
        },
        "start",
      )
      .to(
        ".menu-screen-wrapper",
        {
          opacity: 0,
          duration: 0.5,
          ease: "expo.inOut",
        },
        "start+=.5",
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
    }, 500);
  };

  useEffect(() => {
    const tl = gsap.timeline();
    tl.set(".award-section", {
      clipPath: "polygon(0% 0%, 0% 0%, 100% 0%, 100% 0%)",
    })
      .set(".text-head", {
        clipPath: "polygon(0% 0%, 0% 100%, 0% 100%, 0% 0%)",
      })
      .set([".items-list li span", ".items-list li svg"], {
        y: "-3.875rem ",
      })
      .set(".close-but", {
        scale: 0,
      })
      .set(".menu-screen-wrapper", {
        pointerEvents: "none",
        opacity: 0,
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
      <div className='menu-open-wrapper pointer-events-none fixed right-[48px] top-[48px] z-[100]'>
        <button
          onClick={() => {
            menuIn();
            lenis?.stop();
          }}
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
      {/* <div className='pointer-events-none fixed left-0 top-0 z-[1000] grid h-screen w-full grid-cols-4 *:border *:border-[#FFFFFF54] *:bg-white'>
        <div className='menu-col'></div>
        <div className='menu-col'></div>
        <div className='menu-col'></div>
        <div className='menu-col'></div>
      </div> */}
      <div className='menu-screen-wrapper pointer-events-none fixed left-0 top-0 z-[1001] flex w-full justify-end bg-[#3837373D] opacity-0'>
        <div className='menu-screen flex h-[100dvh] w-full translate-x-[100%] gap-[clamp(1.25rem,-1.25rem+5.2083vw,5rem)] bg-white pl-4 pt-[0.625rem] sm:w-[45%] sm:min-w-[40rem] sm:pl-[3.125rem] sm:pt-[4.625rem] xl:pt-[3.5rem] smh:pt-[clamp(0.875rem,-3.813rem+15vh,4.625rem)]'>
          <button
            onClick={() => menuOut()}
            className='close-but absolute right-3 top-3 z-[10] flex size-[clamp(3.125rem,0.625rem+5.2083vw,6.875rem)] items-center justify-center rounded-full bg-[#854CFF]'
          >
            <svg
              className='size-[clamp(1.25rem,0.5rem+1.5625vw,2.375rem)]'
              width='30'
              height='26'
              viewBox='0 0 30 26'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M28.0872 1.82194L1.29963 21.7297M1.29963 21.7297C4.67621 19.2204 12.8893 16.166 18.7289 24.0237M1.29963 21.7297C4.67621 19.2204 9.96947 12.2372 4.12985 4.37948'
                stroke='white'
                strokeWidth='4'
              />
            </svg>
          </button>
          <div className='flex w-full flex-1 flex-col justify-between gap-[48px] overflow-y-scroll sm:w-auto smh:gap-[clamp(1.25rem,-0.938rem+7vh,3rem)]'>
            <div className='flex flex-col gap-[1.625rem] smh:gap-[clamp(0rem,-1.953rem+6.25vh,1.563rem)]'>
              <div className='text-head flex items-center gap-4'>
                <span className='text-[.75rem]'>Navigation</span>
                <span className='h-[0.0625rem] w-[5.375rem] bg-black'></span>
              </div>
              <ul className='items-list flex cursor-pointer flex-col gap-4 text-[36px] font-light leading-[100%] sm:text-[clamp(2.5rem,1.5rem+2.0833vw,4rem)] xl:text-[3rem] smh:text-[clamp(2.125rem,-0.219rem+7.5vh,4rem)]'>
                <li
                  onClick={() => scrollTo(0)}
                  className='flex cursor-pointer items-end gap-[30px] overflow-hidden leading-[100%]'
                >
                  <span className='block leading-[100%]'>Home</span>
                  <svg
                    className='size-4'
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M11.1687 2.8301L0 13.9988L2.0012 16L13.17 4.8311V13.8675H16.0001V0H2.1327V2.8301H11.1687Z'
                      fill='black'
                    />
                  </svg>
                </li>
                <li
                  onClick={() => scrollTo("#about-us")}
                  className='flex cursor-pointer items-end gap-[30px] overflow-hidden leading-[100%]'
                >
                  <span className='block leading-[100%]'>About Us</span>
                  <svg
                    className='size-4'
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M11.1687 2.8301L0 13.9988L2.0012 16L13.17 4.8311V13.8675H16.0001V0H2.1327V2.8301H11.1687Z'
                      fill='black'
                    />
                  </svg>
                </li>
                <li
                  onClick={() => scrollTo("#services")}
                  className='flex cursor-pointer items-end gap-[30px] overflow-hidden leading-[100%]'
                >
                  <span className='block leading-[100%]'>Services</span>
                  <svg
                    className='size-4'
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M11.1687 2.8301L0 13.9988L2.0012 16L13.17 4.8311V13.8675H16.0001V0H2.1327V2.8301H11.1687Z'
                      fill='black'
                    />
                  </svg>
                </li>
                <li
                  onClick={() => scrollTo("#work")}
                  className='flex cursor-pointer items-end gap-[30px] overflow-hidden leading-[100%]'
                >
                  <span className='block leading-[100%]'>Work</span>
                  <svg
                    className='size-4'
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M11.1687 2.8301L0 13.9988L2.0012 16L13.17 4.8311V13.8675H16.0001V0H2.1327V2.8301H11.1687Z'
                      fill='black'
                    />
                  </svg>
                </li>
              </ul>
            </div>
            <div className='award-section w-full flex-col overflow-hidden rounded-tl-[1.25rem] bg-[#854CFF] p-[1.25rem] text-white sm:p-[5rem_2.5rem_20px] xl:pt-[2rem] smh:pt-[clamp(1.875rem,-2.031rem+12.5vh,5rem)]'>
              <header className='mb-[1.25rem] flex items-center gap-[26px] smh:mb-[clamp(0rem,-1.563rem+5vh,1.25rem)]'>
                <Image
                  src='/award.svg'
                  alt=''
                  width={80}
                  height={80}
                  className='size-[clamp(3.125rem,1.875rem+2.6042vw,5rem)] smh:size-[clamp(2.5rem,-0.625rem+10vh,5rem)]'
                />
                <h2 className='text-[clamp(1.25rem,0.4167rem+1.7361vw,2.5rem)] font-bold capitalize leading-[110%] smh:text-[clamp(1.5rem,0.25rem+4vh,2.5rem)]'>
                  We believe in quality, not quantity
                </h2>
              </header>
              <ul className='mb-[0.625rem] flex flex-col gap-[0.625rem] pl-0 text-[1.25rem] leading-[140%] sm:pl-[106px] smh:text-[clamp(1rem,0.688rem+1vh,1.25rem)]'>
                <li>+ Specialized Skills</li>
                <li>+ Client Focused</li>
                <li>+ Award Winning</li>
              </ul>
              <div className='flex flex-col gap-[0.625rem] text-white'>
                <span className='text-[#FFFFFFB2 text-[1.25rem] font-extralight'>Join our Community </span>
                <div className='flex flex-wrap gap-4 sm:flex-nowrap'>
                  <Link
                    href='https://www.linkedin.com/company/stepbytech1/'
                    target='_blank'
                    className='w-max rounded-[65px] border-2 px-5 py-2'
                  >
                    LinkedIn
                  </Link>
                  <Link
                    href='https://www.facebook.com/profile.php?id=100083937965148'
                    target='_blank'
                    className='w-max rounded-[65px] border-2 px-5 py-2'
                  >
                    Facebook
                  </Link>
                  <Link
                    href='https://x.com/StepByTech1'
                    target='_blank'
                    className='w-max rounded-[65px] border-2 px-5 py-2'
                  >
                    Twitter(x)
                  </Link>
                  <Link
                    href='https://www.instagram.com/stepbytech/'
                    target='_blank'
                    className='w-max rounded-[65px] border-2 px-5 py-2'
                  >
                    Instagram
                  </Link>
                </div>
              </div>
              {/* <button className='flex items-center gap-2 rounded-[0.625rem] bg-white px-[28px] py-[18px] text-[14px] capitalize text-black'>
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
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
