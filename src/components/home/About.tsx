"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import ProjectsSlider from "./ProjectsSlider";
import { useLenis } from "@studio-freight/react-lenis";
import { split } from "@/src/lib/splitType";
import { fadeIn } from "@/src/lib/animations";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  let direction = 1; // 1 = forward, -1 = backward scroll
  gsap.config({ force3D: true });
  gsap.defaults({ ease: "none" });
  const lenis = useLenis();
  function roll(targets: string, vars: gsap.TweenVars, reverse?: boolean) {
    vars = vars || {};

    const tl = gsap.timeline({
      repeat: -1,
    });
    const element: HTMLElement = document.querySelector(targets) as HTMLElement;
    const prevClone = document.querySelectorAll(".clone");
    if (prevClone.length > 0) return;
    const clone = element.cloneNode(true) as HTMLElement;
    clone.classList.add("clone");
    element.parentNode!.appendChild(clone);

    const positionClone = () => {
      gsap.set(clone, {
        position: "absolute",
        overwrite: false,
        top: element.offsetTop,
        left: element.offsetLeft + (reverse ? -element.offsetWidth : element.offsetWidth),
      });
    };
    positionClone();
    tl.to([element, clone], { xPercent: reverse ? 100 : -100, ...vars }, 0);
    window.addEventListener("resize", () => {
      const time = tl.totalTime();
      tl.totalTime(0);
      positionClone();
      tl.totalTime(time);
    });
    return tl;
  }

  const titleTl = () => {
    split(".title-text h2", "words");
    split(".title-text p", "words");
    gsap.set([".title-text h2", ".title-text p"], {
      perspective: 800,
      transformStyle: "preserve-3d",
    });
    const tl = gsap.timeline({
      defaults: {
        ease: (i) => 1 - Math.pow(1 - i, 4),
      },
    });
    tl.fromTo(
      ".title-text h2 .word",
      {
        opacity: 0,
        filter: "blur(15px)",
        z: -200,
      },
      {
        filter: "blur(0px)",
        duration: 1,
        opacity: 1,
        z: 0,
        stagger: 0.07,
      },
    ).fromTo(
      ".title-text p .word",
      {
        opacity: 0,
        filter: "blur(15px)",
        z: -200,
      },
      {
        filter: "blur(0px)",
        duration: 1,
        opacity: 1,
        z: 0,
        stagger: 0.07,
      },
      "-=1",
    );

    ScrollTrigger.create({
      trigger: ".title-text",
      markers: false,
      start: "top 50%",
      animation: tl,
      // toggleActions: "play reverse play reverse",
    });
  };

  const desTl = () => {
    const tl = gsap.timeline({
      defaults: {
        ease: (i) => 1 - Math.pow(1 - i, 4),
      },
      // paused: true,
    });

    split("p.des", "lines");
    gsap.set("p.des .line", { y: "100%", opacity: 0 });
    tl.fromTo(
      "p.des .line",
      {
        opacity: 0,
        filter: "blur(15px)",
        z: -200,
        y: 20,
      },
      {
        filter: "blur(0px)",
        // duration: 1,
        opacity: 1,
        z: 0,
        y: 0,
        stagger: 0.1,
      },
    );

    ScrollTrigger.create({
      trigger: "p.des",
      markers: false,
      start: "top 50%",
      animation: tl,
      // toggleActions: "play reverse play reverse",
    });
  };

  useEffect(() => {
    const roll1 = roll(".text-row .slider-container .dis-wrap", { duration: 18 });
    if (!lenis) return;

    lenis?.on("scroll", (e: any) => {
      if (e.direction !== direction) {
        direction *= -1;
        gsap.to([roll1], { timeScale: direction, overwrite: true });
      }
    });
    // TypeError: Cannot read properties of undefined (reading '_gsap')
    // }, [lenis]);
    // Without it it's not working because lenis not defined yet
  }, []);

  useEffect(() => {
    titleTl();
    desTl();
    fadeIn([".company .header-1 h3", ".company .header-1 p"], ".company .header-1", "words");
    fadeIn([".company .header-2 h3", ".company .header-2 p"], ".company .header-2", "words");
    fadeIn(
      [".col-box:nth-child(1) .text-wrapper h4", ".col-box:nth-child(1) .text-wrapper p"],
      ".col-box:nth-child(1)",
      "words",
    );
    fadeIn(
      [".col-box:nth-child(2) .text-wrapper h4", ".col-box:nth-child(2) .text-wrapper p"],
      ".col-box:nth-child(2)",
      "words",
    );
    fadeIn(
      [".col-box:nth-child(3) .text-wrapper h4", ".col-box:nth-child(3) .text-wrapper p"],
      ".col-box:nth-child(3)",
      "words",
    );
    fadeIn(
      [".col-box:nth-child(4) .text-wrapper h4", ".col-box:nth-child(4) .text-wrapper p"],
      ".col-box:nth-child(4)",
      "words",
    );
    fadeIn([".bottom-text"], ".bottom-text", "lines");
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();
    const tl2 = gsap.timeline();
    tl.to(".curve-line-1", {
      clipPath: "polygon(94% 0%, 100% 0%, 100% 33%, 94% 33%)",
      ease: "none",
    })
      .to(".curve-line-1", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 33%, 0% 33%)",
        ease: "none",
      })
      .to(".curve-line-1", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "none",
      });
    ScrollTrigger.create({
      trigger: ".curve-line-1",
      start: "top 60%",
      end: "bottom 60%",
      markers: false,
      scrub: true,
      once: true,
      animation: tl,
    });
    tl2
      .to(".curve-line-2", {
        clipPath: "polygon(94% 0%, 100% 0%, 100% 24%, 94% 24%)",
        ease: "none",
      })
      .to(".curve-line-2", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 24%, 0% 24%)",
        ease: "none",
      })
      .to(".curve-line-2", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "none",
      });
    ScrollTrigger.create({
      trigger: ".curve-line-2",
      start: "top 60%",
      end: "bottom 60%",
      markers: false,
      scrub: true,
      once: true,
      animation: tl2,
    });
  }, []);

  return (
    <div
      className='text-row relative inline-block w-full px-[40px]'
      // ref={wrapper}
      id='about-us'
    >
      <Image
        src='/about-circles.png'
        alt=''
        width={1900}
        height={900}
        className='pointer-events-none absolute left-0 top-0 size-full select-none object-cover'
      />
      <header className='absolute flex whitespace-nowrap text-[clamp(7.5rem,4.3317rem+6.6007vw,12.5rem)] font-extralight'>
        <div
          // Use framer motion instead of this
          // data-scroll
          // data-scroll-speed='.2'
          // data-scroll-direction='horizontal'
          // data-scroll-position='top'
          className='slider-container relative flex w-full'
        >
          <div className='dis-wrap flex'>
            <h1>Discover the Minds Behind the Innovation </h1>
          </div>
          {/* <h1 ref={secondText} className='absolute left-[100%] top-0'>
            Discover the Minds Behind the Innovation
          </h1> */}
        </div>
      </header>
      <div className='title-text mb-[130px] mt-[clamp(21.875rem,17.9146rem+8.2508vw,28.125rem)] flex flex-col items-center justify-center gap-5 text-center'>
        <h2 className='text-[clamp(4.375rem,3.1869rem+2.4752vw,6.25rem)] font-normal leading-[93%]'>Who we Are ?</h2>
        <p className='text-[clamp(1.125rem,0.8874rem+0.495vw,1.5rem)] leading-[116%]'>
          Innovators driving impactful solutions through technology and creativity.
        </p>
      </div>
      <p className='des mx-auto mb-[150px] text-center text-[clamp(1.5rem,-0.2049rem+3.5519vw,3.125rem)] font-extralight leading-[100%] text-[#00000099] sm:max-w-[73%] xl:text-[50px]'>
        At Step by Tech, our mission is to empower businesses by delivering innovative, reliable, and scalable
        technology solutions. We strive to transform ideas into impactful realities, leveraging cutting-edge
        advancements to drive growth, efficiency, and success across industries. Through collaboration and creativity,
        we aim to shape a smarter, more connected future
      </p>
      <div
        //  className="mx-[50px] md:p-[80px] p-[40px] lg:p-[120px] md:mx-[100px] lg:mx-[260px]"
        className='company relative mx-auto mb-[50px] max-w-[1440px]'
      >
        <div className='relative mb-[150px] overflow-hidden p-[40px] pb-[20px] md:p-[80px] md:pb-[30px] lg:p-[120px] lg:pb-[50px]'>
          <div
            className='gradient-box absolute left-[-440px] top-[clamp(9.375rem,1.4583rem+16.4931vw,21.25rem)] z-[-1] h-[280px] w-[640px] bg-[#504CFF99] blur-[80px] filter'
            style={{
              transform: "translate3d(0px, 0px, 0px)",
            }}
          ></div>
          <div
            className='gradient-box absolute bottom-0 right-0 z-[-1] h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter'
            style={{
              transform: "translate3d(0px, 0px, 0px)",
            }}
          ></div>
          <div
            className='gradient-box absolute bottom-[600px] right-0 z-[-1] h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter'
            style={{
              transform: "translate3d(0px, 0px, 0px)",
            }}
          ></div>
          <div className='header-1 mb-[150px] flex flex-col gap-8'>
            <h3 className='text-[clamp(2.125rem,0.7083rem+2.9514vw,4.25rem)] leading-[110%]'>
              Company that empower your
              <br className='hidden sm:block' /> business to thrive in the future.
            </h3>
            <p className='max-w-[440px] text-base leading-[175%]'>
              We specialize in IT solutions like Web Design, UI/UX Design, Branding, and App Development
            </p>
          </div>
          <div
            className='curve-line-1 absolute left-[20px] top-[clamp(0rem,-6.6667rem+13.8889vw,10rem)] flex w-[calc(100%-40px)] flex-col md:left-[40px] md:w-[calc(100%-80px)] lg:left-[80px] lg:w-[calc(100%-120px)]'
            style={{
              clipPath: "polygon(100% 0, 100% 0, 100% 0, 100% 0)",
            }}
          >
            <div className='curve-line bottom-0 right-[-46px] ml-auto h-[264px] w-[62px] rounded-r-[48px] border-4 border-[#854CFF] border-l-transparent md:right-[-52px]'></div>
            <div className='line relative ml-[60px] mt-[-4px] h-[4px] w-[calc(100%-120px)] bg-[#854CFF] md:ml-[40px] md:w-[calc(100%-80px)] lg:ml-[56px] lg:w-[calc(100%-114px)]'></div>
            <div className='curve-line left-[-55px] top-0 mt-[-4px] h-[550px] w-[62px] rounded-l-[48px] border-4 border-[#854CFF] border-r-transparent md:left-[-52px]'></div>
          </div>
          <div className='header-2 mb-[140px] flex flex-col gap-8'>
            <h3 className='text-[clamp(2.125rem,0.7083rem+2.9514vw,4.25rem)] leading-[110%]'>
              Let’s work together
              <br className='hidden sm:block' /> with our us
            </h3>
            <div className='flex flex-col justify-between gap-8 sm:flex-row sm:items-end'>
              <p className='max-w-[440px] text-base leading-[175%]'>
                We help you build a modern, user-friendly website/Apps with a clean and elegant design.
              </p>
              <button className='flex items-center gap-[10px] rounded-[40px] bg-white px-6 py-4 text-base font-medium text-[#16121E]'>
                <span>Get Started</span>
                <svg width='21' height='20' viewBox='0 0 21 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <rect x='1.00195' y='0.5' width='19' height='19' rx='9.5' stroke='black' />
                  <path
                    d='M14.5231 12.7727L14.2999 7.10815C14.2935 7.00261 14.2663 6.89775 14.2199 6.79958C14.131 6.60182 13.9702 6.44104 13.7724 6.35212C13.6743 6.30574 13.5694 6.27855 13.4639 6.27209L7.79933 6.04892C7.6937 6.04476 7.58993 6.06145 7.49393 6.09803C7.39793 6.1346 7.31159 6.19036 7.23984 6.26211C7.09494 6.40701 7.01825 6.60827 7.02666 6.8216C7.03506 7.03493 7.12787 7.24286 7.28466 7.39965C7.44145 7.55644 7.64938 7.64925 7.86271 7.65765L11.5954 7.79906L6.92128 12.4732C6.77697 12.6175 6.7006 12.8179 6.70897 13.0304C6.71734 13.2429 6.80977 13.4499 6.96592 13.6061C7.12207 13.7623 7.32915 13.8547 7.54161 13.863C7.75408 13.8714 7.95451 13.795 8.09882 13.6507L12.773 8.9766L12.9144 12.7093C12.9181 12.815 12.9427 12.9206 12.9869 13.02C13.031 13.1194 13.0937 13.2106 13.1714 13.2883C13.2492 13.366 13.3403 13.4287 13.4397 13.4729C13.5391 13.517 13.6447 13.5416 13.7504 13.5454C13.8562 13.55 13.9602 13.5336 14.0564 13.4972C14.1526 13.4607 14.2391 13.405 14.3109 13.3332C14.3827 13.2613 14.4385 13.1748 14.4749 13.0786C14.5113 12.9824 14.5277 12.8785 14.5231 12.7727Z'
                    fill='#16121E'
                  />
                </svg>
              </button>
            </div>
          </div>
          <div className='grid grid-cols-7 grid-rows-2 gap-6'>
            <div className='col-box relative col-span-7 overflow-hidden rounded-[24px] bg-[#504CFF] px-[32px] py-[40px] text-white sm:col-span-4'>
              <div className='flex flex-col lg:max-w-[44%]'>
                <Image src='/globe.svg' alt='Globe icon' width={60} height={60} className='mb-[24px] size-[60px]' />
                <div className='text-wrapper flex flex-col gap-4'>
                  <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>Website Dev</h4>
                  <p className='text-base leading-[150%]'>
                    help you to build website company that is modern, user friendly, good CEO, and Clean design
                  </p>
                  <div className='flex items-center gap-1'>
                    <a
                      className='relative text-base leading-6 before:absolute before:bottom-[-1px] before:left-0 before:h-[1.5px] before:w-full before:bg-white'
                      href='google.com'
                    >
                      Start with us
                    </a>
                    <svg width='21' height='20' viewBox='0 0 21 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <path
                        d='M15.2903 13.0168L15.2903 7.12426C15.2879 7.01458 15.2639 6.90644 15.2196 6.80606C15.1351 6.60367 14.9742 6.44275 14.7718 6.35823C14.6714 6.31394 14.5633 6.28991 14.4536 6.28752L8.56102 6.28752C8.45114 6.28752 8.34234 6.30916 8.24082 6.35121C8.1393 6.39326 8.04706 6.4549 7.96936 6.5326C7.81244 6.68952 7.72428 6.90234 7.72428 7.12426C7.72428 7.34618 7.81244 7.55901 7.96936 7.71593C8.12628 7.87285 8.33911 7.96101 8.56102 7.96101L12.4442 7.95511L7.38251 13.0168C7.22623 13.1731 7.13844 13.3851 7.13844 13.6061C7.13844 13.8271 7.22623 14.039 7.38251 14.1953C7.53879 14.3516 7.75075 14.4394 7.97177 14.4394C8.19278 14.4394 8.40474 14.3516 8.56102 14.1953L13.6227 9.13362L13.6168 13.0168C13.6164 13.1268 13.6377 13.2358 13.6796 13.3376C13.7215 13.4393 13.7831 13.5317 13.8609 13.6095C13.9387 13.6873 14.0311 13.7489 14.1328 13.7908C14.2346 13.8327 14.3436 13.854 14.4536 13.8536C14.5636 13.854 14.6726 13.8327 14.7743 13.7908C14.876 13.7489 14.9685 13.6873 15.0463 13.6095C15.124 13.5317 15.1857 13.4393 15.2275 13.3376C15.2694 13.2358 15.2908 13.1268 15.2903 13.0168Z'
                        fill='white'
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <Image
                src='/website-dev.svg'
                alt='Website Dev'
                width={460}
                height={340}
                className='pointer-events-none absolute bottom-[-24px] right-[-130px] h-[340px] w-[460px] select-none'
              />
            </div>
            <div className='col-box relative col-span-7 overflow-hidden rounded-[24px] bg-[#151515] px-[32px] py-[40px] text-white sm:col-span-3'>
              <div className='relative z-[2] flex flex-col lg:max-w-[53%]'>
                <Image src='/pen.svg' alt='Pen' width={60} height={60} className='mb-[24px] size-[60px]' />
                <div className='text-wrapper flex flex-col gap-4'>
                  <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>UI/UX Design</h4>
                  <p className='text-base leading-[150%]'>
                    help you to build website company that is modern, user friendly, good CEO, and Clean design
                  </p>
                  <div className='flex items-center gap-1'>
                    <a
                      className='relative text-base leading-6 before:absolute before:bottom-[-1px] before:left-0 before:h-[1.5px] before:w-full before:bg-white'
                      href='google.com'
                    >
                      Start with us
                    </a>
                    <svg width='21' height='20' viewBox='0 0 21 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <path
                        d='M15.2903 13.0168L15.2903 7.12426C15.2879 7.01458 15.2639 6.90644 15.2196 6.80606C15.1351 6.60367 14.9742 6.44275 14.7718 6.35823C14.6714 6.31394 14.5633 6.28991 14.4536 6.28752L8.56102 6.28752C8.45114 6.28752 8.34234 6.30916 8.24082 6.35121C8.1393 6.39326 8.04706 6.4549 7.96936 6.5326C7.81244 6.68952 7.72428 6.90234 7.72428 7.12426C7.72428 7.34618 7.81244 7.55901 7.96936 7.71593C8.12628 7.87285 8.33911 7.96101 8.56102 7.96101L12.4442 7.95511L7.38251 13.0168C7.22623 13.1731 7.13844 13.3851 7.13844 13.6061C7.13844 13.8271 7.22623 14.039 7.38251 14.1953C7.53879 14.3516 7.75075 14.4394 7.97177 14.4394C8.19278 14.4394 8.40474 14.3516 8.56102 14.1953L13.6227 9.13362L13.6168 13.0168C13.6164 13.1268 13.6377 13.2358 13.6796 13.3376C13.7215 13.4393 13.7831 13.5317 13.8609 13.6095C13.9387 13.6873 14.0311 13.7489 14.1328 13.7908C14.2346 13.8327 14.3436 13.854 14.4536 13.8536C14.5636 13.854 14.6726 13.8327 14.7743 13.7908C14.876 13.7489 14.9685 13.6873 15.0463 13.6095C15.124 13.5317 15.1857 13.4393 15.2275 13.3376C15.2694 13.2358 15.2908 13.1268 15.2903 13.0168Z'
                        fill='white'
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <Image
                src='/ui-ux-design.svg'
                alt='ui-ux-design'
                width={220}
                height={380}
                className='pointer-events-none absolute bottom-[-70px] right-[-40px] z-[2] h-[380px] w-[220px] select-none'
              />
              <div
                className='gradient-box absolute bottom-[-84px] right-[-364px] z-[1] h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter'
                style={{
                  transform: "translate3d(0px, 0px, 0px)",
                }}
              ></div>
            </div>
            <div className='col-box relative col-span-7 overflow-hidden rounded-[24px] bg-[#151515] px-[32px] py-[40px] text-white sm:col-span-3'>
              <div className='relative z-[2] flex flex-col lg:max-w-[61%]'>
                <Image src='/sale.svg' alt='Sale' width={60} height={60} className='mb-[24px] size-[60px]' />
                <div className='text-wrapper flex flex-col gap-4'>
                  <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>Game Dev</h4>
                  <p className='text-base leading-[150%]'>
                    help you to build website company that is modern, user friendly, good CEO, and Clean design
                  </p>
                  <div className='flex items-center gap-1'>
                    <a
                      className='relative text-base leading-6 before:absolute before:bottom-[-1px] before:left-0 before:h-[1.5px] before:w-full before:bg-white'
                      href='google.com'
                    >
                      Start with us
                    </a>
                    <svg width='21' height='20' viewBox='0 0 21 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <path
                        d='M15.2903 13.0168L15.2903 7.12426C15.2879 7.01458 15.2639 6.90644 15.2196 6.80606C15.1351 6.60367 14.9742 6.44275 14.7718 6.35823C14.6714 6.31394 14.5633 6.28991 14.4536 6.28752L8.56102 6.28752C8.45114 6.28752 8.34234 6.30916 8.24082 6.35121C8.1393 6.39326 8.04706 6.4549 7.96936 6.5326C7.81244 6.68952 7.72428 6.90234 7.72428 7.12426C7.72428 7.34618 7.81244 7.55901 7.96936 7.71593C8.12628 7.87285 8.33911 7.96101 8.56102 7.96101L12.4442 7.95511L7.38251 13.0168C7.22623 13.1731 7.13844 13.3851 7.13844 13.6061C7.13844 13.8271 7.22623 14.039 7.38251 14.1953C7.53879 14.3516 7.75075 14.4394 7.97177 14.4394C8.19278 14.4394 8.40474 14.3516 8.56102 14.1953L13.6227 9.13362L13.6168 13.0168C13.6164 13.1268 13.6377 13.2358 13.6796 13.3376C13.7215 13.4393 13.7831 13.5317 13.8609 13.6095C13.9387 13.6873 14.0311 13.7489 14.1328 13.7908C14.2346 13.8327 14.3436 13.854 14.4536 13.8536C14.5636 13.854 14.6726 13.8327 14.7743 13.7908C14.876 13.7489 14.9685 13.6873 15.0463 13.6095C15.124 13.5317 15.1857 13.4393 15.2275 13.3376C15.2694 13.2358 15.2908 13.1268 15.2903 13.0168Z'
                        fill='white'
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <Image
                src='/sale-ticket.svg'
                alt='sale-ticket'
                width={490}
                height={490}
                className='pointer-events-none absolute bottom-[-150px] right-[-150px] z-[2] h-[490px] w-[490px] select-none'
              />
              <div
                className='gradient-box absolute bottom-[-230px] left-[-210px] z-[1] h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter'
                style={{
                  transform: "translate3d(0px, 0px, 0px)",
                }}
              ></div>
            </div>
            <div className='col-box relative col-span-7 overflow-hidden rounded-[24px] bg-[#854CFF] px-[32px] py-[40px] text-white sm:col-span-4'>
              <div className='flex flex-col lg:max-w-[44%]'>
                <Image src='/shope.svg' alt='Shope icon' width={60} height={60} className='mb-[24px] size-[60px]' />
                <div className='text-wrapper flex flex-col gap-4'>
                  <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>Mobile Dev</h4>
                  <p className='text-base leading-[150%]'>
                    help you to build website company that is modern, user friendly, good CEO, and Clean design
                  </p>
                  <div className='flex items-center gap-1'>
                    <a
                      className='relative text-base leading-6 before:absolute before:bottom-[-1px] before:left-0 before:h-[1.5px] before:w-full before:bg-white'
                      href='google.com'
                    >
                      Start with us
                    </a>
                    <svg width='21' height='20' viewBox='0 0 21 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <path
                        d='M15.2903 13.0168L15.2903 7.12426C15.2879 7.01458 15.2639 6.90644 15.2196 6.80606C15.1351 6.60367 14.9742 6.44275 14.7718 6.35823C14.6714 6.31394 14.5633 6.28991 14.4536 6.28752L8.56102 6.28752C8.45114 6.28752 8.34234 6.30916 8.24082 6.35121C8.1393 6.39326 8.04706 6.4549 7.96936 6.5326C7.81244 6.68952 7.72428 6.90234 7.72428 7.12426C7.72428 7.34618 7.81244 7.55901 7.96936 7.71593C8.12628 7.87285 8.33911 7.96101 8.56102 7.96101L12.4442 7.95511L7.38251 13.0168C7.22623 13.1731 7.13844 13.3851 7.13844 13.6061C7.13844 13.8271 7.22623 14.039 7.38251 14.1953C7.53879 14.3516 7.75075 14.4394 7.97177 14.4394C8.19278 14.4394 8.40474 14.3516 8.56102 14.1953L13.6227 9.13362L13.6168 13.0168C13.6164 13.1268 13.6377 13.2358 13.6796 13.3376C13.7215 13.4393 13.7831 13.5317 13.8609 13.6095C13.9387 13.6873 14.0311 13.7489 14.1328 13.7908C14.2346 13.8327 14.3436 13.854 14.4536 13.8536C14.5636 13.854 14.6726 13.8327 14.7743 13.7908C14.876 13.7489 14.9685 13.6873 15.0463 13.6095C15.124 13.5317 15.1857 13.4393 15.2275 13.3376C15.2694 13.2358 15.2908 13.1268 15.2903 13.0168Z'
                        fill='white'
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <Image
                src='/game-dev.svg'
                alt='Game Dev'
                width={200}
                height={300}
                className='pointer-events-none absolute right-0 top-[20px] h-[300px] w-[200px] select-none'
              />
            </div>
          </div>
        </div>
        <p className='bottom-text mx-[clamp(1.25rem,-10.4167rem+24.3056vw,18.75rem)] text-[clamp(1.25rem,1rem+0.5208vw,1.625rem)] leading-[138%]'>
          At Step by Tech, we fuse creativity with technology to craft innovative solutions. Our expert team is
          committed to turning ideas into impactful products that drive meaningful success.
        </p>
        <div
          className='curve-line-2 absolute bottom-[-640px] left-[20px] flex w-[calc(100%-40px)] flex-col md:left-[40px] md:w-[calc(100%-80px)] lg:left-[80px] lg:w-[calc(100%-120px)]'
          style={{
            clipPath: "polygon(94% 0%, 100% 0%, 100% 0%, 94% 0%)",
          }}
        >
          <div className='curve-line bottom-0 right-[-46px] ml-auto h-[144px] w-[62px] rounded-br-[48px] border-4 border-[#854CFF] border-l-transparent border-t-transparent md:right-[-52px]'></div>
          <div className='line relative ml-[60px] mt-[-4px] h-[4px] w-[calc(100%-120px)] bg-[#854CFF] md:ml-[40px] md:w-[calc(100%-80px)] lg:ml-[56px] lg:w-[calc(100%-114px)]'></div>
          <div className='curve-line left-[-55px] top-0 mt-[-4px] h-[550px] w-[62px] rounded-l-[48px] border-4 border-[#854CFF] border-r-transparent md:left-[-52px]'></div>
        </div>
      </div>
      <ProjectsSlider />
    </div>
  );
}
