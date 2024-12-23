"use client";
import Image from "next/image";
import img from "/public/main-bg.png";
import { useEffect } from "react";
import { split } from "@/src/lib/splitType";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useLenis } from "lenis/react";
import { menuIn } from "../layout/Header";
import { fadeEl, fadeIn } from "@/src/lib/animations";
gsap.registerPlugin(ScrollTrigger);

function Header() {
  const lenis = useLenis();
  const scrollTo = (id: string | number) => {
    lenis?.scrollTo(id, {
      lerp: 0.1,
      duration: 1,
      easing: (i) => 1 - Math.pow(1 - i, 4),
    });
  };
  return (
    <header className='relative z-[1] grid grid-cols-[max-content_max-content] items-center justify-between pr-[20px] sm:pr-0 md:grid-cols-[max-content_auto_206px] lg:grid-cols-[12.875rem_auto_12.875rem]'>
      <Image
        src={"/logo.png"}
        alt='Step By Tech Logo'
        width={140}
        height={140}
        className='h-auto w-[5rem] md:w-[clamp(6.25rem,-4.583rem+22.222vh,8.75rem)] xl:w-[7rem] smh:w-[clamp(3.75rem,-1.161rem+15.714vh,7.188rem)]'
      />
      <nav className='hidden rounded-full bg-[#FFFFFF12] px-[clamp(1rem,0.2079rem+1.6502vw,2.25rem)] md:block'>
        <ul className='flex items-center gap-4 text-base font-semibold *:cursor-pointer *:px-[clamp(1rem,0.3663rem+1.3201vw,2rem)] *:py-[1.125rem]'>
          <li onClick={() => scrollTo(0)}>Home</li>
          <li onClick={() => scrollTo("#about-us")}>About Us</li>
          <li onClick={() => scrollTo("#services")}>Services</li>
          <li onClick={() => scrollTo("#work")}>Work</li>
        </ul>
      </nav>
      <div className='flex gap-4'>
        <button
          onClick={() => {
            document.body.classList.add("submit-modal-open");
            lenis?.stop();
            document.body.setAttribute("data-lenis-prevent", "true");
            document.body.classList.add("overflow-hidden");
          }}
          className='sbt-but !hidden bg-[#F1F1F1] text-black md:!flex'
        >
          <svg
            className='size-[1.125rem]'
            width='18'
            height='18'
            viewBox='0 0 18 18'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M4.73682 9H13.2631'
              stroke='black'
              strokeWidth='1.06579'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M9 13.2631V4.73682'
              stroke='black'
              strokeWidth='1.06579'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
          <span>Become a Client</span>
        </button>
        <button
          onClick={() => {
            console.log("test");

            menuIn();
            lenis?.stop();
          }}
          className='!flex size-[40px] cursor-pointer items-center justify-center rounded-full bg-[#282828] md:!hidden'
        >
          <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
            <path
              d='M3 12H21M3 6H21M3 18H21'
              stroke='white'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default function Main() {
  const lenis = useLenis();
  useEffect(() => {
    gsap.config({ force3D: true });
    const tl = gsap.timeline({
      defaults: {
        ease: (i) => 1 - Math.pow(1 - i, 4),
      },
      paused: true,
    });
    split(".home-main .header-text", "lines");
    split(".home-main footer p", "lines");
    const mm = gsap.matchMedia();
    tl.fromTo(
      [".home-main .header-text .line", ".header-p", ".home-main footer p .line", ".home-main .rotate-wrapper"],
      {
        opacity: 0,
        filter: "blur(15px)",
        y: 100,
      },
      {
        filter: "blur(0px)",
        duration: 1,
        opacity: 1,
        y: 0,
        stagger: 0.07,
        onComplete: () => {
          ScrollTrigger.refresh();
          split(".home-main .header-text", "lines").revert();
          split(".home-main footer p", "lines").revert();
        },
      },
    );

    mm.add("(max-width: 767px)", () => {
      fadeIn([".mobile-text p"], ".mobile-text", "lines");
      fadeEl([".mobile-text button"], ".mobile-text");
    });

    setTimeout(() => {
      tl.play();
    }, 2000);
  }, []);
  return (
    <>
      <div
        id='home'
        className='home-main relative m-2 flex h-[calc(100svh-1rem)] w-auto flex-col overflow-hidden rounded-[2.125rem] bg-black p-2 pb-[1.5rem] text-white sm:mx-[2.125rem] sm:my-[2.375rem] sm:h-[calc(100vh-4.75rem)] sm:p-[1.875rem]'
      >
        <Header />
        <Image
          src={img}
          alt='Main section background'
          width={1900}
          height={1020}
          placeholder='blur'
          className='pointer-events-none absolute left-0 top-0 z-[0] size-full select-none object-cover'
        />
        <main className='content relative z-[1] mb-[clamp(0rem,-33.516rem+68.75vh,13.75rem)] mt-auto flex w-auto flex-col items-center justify-center gap-4 text-center sm:my-auto'>
          {/*  xxl:text-[clamp(5.9375rem,2.0499rem+3.11vw,10rem)] */}
          <h1 className='header-text text-[clamp(1.875rem,0.8555rem+4.7281vw,3.125rem)] font-normal leading-[110%] text-white sm:text-[clamp(1.5rem,0.4383rem+3.9506vw,3.5rem)] lg:text-[clamp(3.5rem,0.8173rem+3.4615vw,4.0625rem)] xl:text-[clamp(4.25rem,-2.751rem+14.362vh,5.938rem)] smh:text-[clamp(2.25rem,-1.679rem+12.571vh,5rem)]'>
            StepbyTech Where
            <br /> Innovation Meets
            <br className='smh:hidden' /> Execution
          </h1>
          {/* xxl:text-[clamp(1rem,-1.6316rem+2.1053vw,3.75rem)] */}
          <p className='header-p px-[40px] text-[20px] sm:px-0 sm:text-base sm:leading-[150%] smh:text-[clamp(0.875rem,0.161rem+2.286vh,1.375rem)]'>
            Turning cutting-edge technology into impactful results for your business.
          </p>
          <div className='rotate-wrapper relative'>
            <svg
              // xxl:size-[clamp(2.0625rem,-0.1504rem+1.7703vw,4.375rem)]
              className='absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] xl:size-[2.5rem]'
              width='33'
              height='33'
              viewBox='0 0 33 33'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M8.51682 12.5456C8.51682 10.4076 9.36612 8.35723 10.8779 6.84546C12.3897 5.33368 14.4401 4.48438 16.5781 4.48438C18.716 4.48438 20.7664 5.33368 22.2782 6.84546C23.79 8.35723 24.6393 10.4076 24.6393 12.5456V20.6069C24.6393 22.7448 23.79 24.7952 22.2782 26.307C20.7664 27.8188 18.716 28.6681 16.5781 28.6681C14.4401 28.6681 12.3897 27.8188 10.8779 26.307C9.36612 24.7952 8.51682 22.7448 8.51682 20.6069V12.5456Z'
                stroke='white'
                strokeWidth='2.01537'
                strokeLinejoin='round'
              />
              <path
                d='M16.5798 9.85889V15.232'
                stroke='white'
                strokeWidth='2.01537'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            <svg
              // xxl:size-[clamp(9.375rem,-2.5867rem+9.5694vw,21.875rem)]
              className='rotate-anim size-[150px] sm:size-[clamp(5rem,-13.958rem+38.889vh,9.375rem)] xl:size-[8rem]'
              width='151'
              height='151'
              viewBox='0 0 151 151'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M68.8485 142.166C68.5341 144.075 66.7999 145.081 64.509 144.703C62.4568 144.365 61.2932 142.997 61.4326 141.059L62.594 141.251C62.509 142.56 63.2635 143.436 64.6953 143.672C66.302 143.937 67.4882 143.282 67.7005 141.994C67.8655 140.991 67.3817 140.258 66.2383 139.759L64.3602 138.96C62.6491 138.237 61.8941 137.067 62.1483 135.524C62.4731 133.551 64.2074 132.546 66.5619 132.933C68.7732 133.298 70.0773 134.705 69.9139 136.59L68.7367 136.396C68.8696 135.193 67.948 134.24 66.3889 133.983C64.7185 133.708 63.519 134.344 63.3042 135.649C63.1365 136.667 63.5992 137.429 64.777 137.917L66.6233 138.712C68.3343 139.435 69.1053 140.607 68.8485 142.166Z'
                fill='white'
              />
              <path
                d='M54.387 134.153C53.4164 136.403 51.3754 137.349 49.288 136.449C47.6299 135.733 46.831 134.248 47.1882 132.646L48.2098 133.086C48.0484 134.193 48.6708 135.111 49.6627 135.539C51.1136 136.165 52.614 135.495 53.3739 133.733C54.1082 132.031 53.6524 130.482 52.2016 129.857C51.1356 129.397 50.0216 129.619 49.3444 130.415L48.308 129.968C49.2807 128.649 50.969 128.236 52.5975 128.939C54.6257 129.813 55.3576 131.903 54.387 134.153Z'
                fill='white'
              />
              <path
                d='M35.2564 128.178L35.8352 127.363L36.3347 127.717C37.5046 128.548 38.8141 128.292 39.673 127.082L42.2497 123.454L43.1567 124.099L38.6381 130.461L37.7837 129.854L38.4181 128.821C37.6829 129.328 36.6951 129.298 35.8012 128.664C35.6041 128.524 35.4425 128.389 35.2564 128.178Z'
                fill='white'
              />
              <path
                d='M32.1809 120.446C30.4099 122.046 28.0057 121.957 26.4713 120.258C24.9369 118.559 25.0934 116.158 26.8644 114.559C28.6234 112.971 31.0276 113.059 32.562 114.758C34.0964 116.457 33.9399 118.858 32.1809 120.446ZM31.4125 119.62C32.7766 118.388 32.9439 116.673 31.8201 115.428C30.7071 114.196 28.973 114.176 27.6089 115.408C26.2687 116.618 26.1002 118.356 27.2132 119.588C28.337 120.833 30.0723 120.83 31.4125 119.62Z'
                fill='white'
              />
              <path
                d='M24.9857 104.794L25.5505 105.753L15.4247 111.721L14.8598 110.762L24.9857 104.794Z'
                fill='white'
              />
              <path d='M21.1292 96.8437L21.543 97.8764L10.6327 102.248L10.2189 101.216L21.1292 96.8437Z' fill='white' />
              <path
                d='M17.2581 76.8546C17.2829 79.1278 15.5564 80.485 13.2187 80.5106C10.8649 80.5363 9.07682 79.2176 9.05143 76.896C9.03733 75.6062 9.59032 74.5683 10.7129 74.0078L5.27974 74.0672L5.26758 72.9548L17.0205 72.8262L17.0311 73.7936L15.4363 73.9239C16.6514 74.4588 17.2438 75.5487 17.2581 76.8546ZM16.2403 76.6723C16.2216 74.9633 14.9209 73.9779 13.1152 73.9976C11.3257 74.0172 10.0307 75.031 10.0494 76.74C10.0679 78.4328 11.3846 79.4019 13.1741 79.3824C14.9798 79.3626 16.2588 78.3651 16.2403 76.6723Z'
                fill='white'
              />
              <path
                d='M13.8999 64.8019C11.5829 64.2313 10.3088 62.1906 10.8563 59.9676C11.4038 57.7445 13.4798 56.5289 15.7968 57.0996C18.0981 57.6663 19.3723 59.707 18.8248 61.93C18.2773 64.1531 16.2012 65.3687 13.8999 64.8019ZM14.1541 63.7022C15.9388 64.1417 17.4532 63.3191 17.8542 61.691C18.2513 60.0785 17.296 58.6311 15.5113 58.1916C13.7579 57.7597 12.224 58.5941 11.8269 60.2066C11.4259 61.8348 12.4008 63.2704 14.1541 63.7022Z'
                fill='white'
              />
              <path
                d='M22.9206 49.6837L14.8518 48.12L15.4114 47.1213L20.2672 48.0862C20.804 48.1837 21.3391 48.3172 21.9665 48.4839C21.481 48.064 20.9178 47.4528 20.7322 47.2564L17.3815 43.6049L17.9411 42.6062L22.7969 43.5711C23.2336 43.6494 23.9189 43.8116 24.4962 43.9688C24.0124 43.5129 23.8594 43.3902 23.2619 42.7413L19.9113 39.0898L20.4787 38.077L25.994 44.1981L25.466 45.1405L20.402 44.1513C19.801 44.0364 19.316 43.9125 18.8608 43.7684C19.1714 44.0717 19.5162 44.4128 19.9764 44.9109L23.4643 48.7132L22.9206 49.6837Z'
                fill='white'
              />
              <path
                d='M32.0124 36.3042L31.2367 37.1017L25.6427 31.6609L26.3172 30.9674L27.4005 31.7961C27.0436 30.7293 27.3585 29.5962 28.1454 28.7871C29.6405 27.2499 31.1719 27.5023 32.5819 28.8737L36.003 32.2012L35.2274 32.9987L31.9796 29.8399C30.6736 28.5696 29.638 28.7094 28.7387 29.634C27.6258 30.7782 27.8284 32.2348 29.0882 33.4601L32.0124 36.3042Z'
                fill='white'
              />
              <path
                d='M45.8838 16.1258L46.9688 15.6294L46.3382 14.2513C45.6071 12.6532 46.205 11.6349 47.29 11.1386C47.5392 11.0245 47.8392 10.905 48.0939 10.8417L48.4896 11.7067L47.8885 11.9817C46.9942 12.3909 46.9675 12.9527 47.3499 13.7884L47.9804 15.1666L49.6518 14.4019L50.0409 15.2523L48.3695 16.017L51.227 22.2627L50.2154 22.7256L47.3578 16.4798L46.2729 16.9762L45.8838 16.1258Z'
                fill='white'
              />
              <path
                d='M57.6151 15.5433C57.0973 13.2139 58.3597 11.166 60.5946 10.6692C62.8295 10.1723 64.8408 11.4925 65.3586 13.8218C65.8729 16.1354 64.6105 18.1834 62.3756 18.6802C60.1406 19.177 58.1294 17.8569 57.6151 15.5433ZM58.7133 15.2826C59.1122 17.0768 60.5218 18.0683 62.1586 17.7044C63.7797 17.344 64.6522 15.8452 64.2534 14.051C63.8615 12.2883 62.4327 11.2846 60.8116 11.645C59.1747 12.0089 58.3215 13.5199 58.7133 15.2826Z'
                fill='white'
              />
              <path
                d='M77.6735 9.09973V10.0994H77.0608C75.6259 10.0994 74.7068 11.0667 74.7068 12.5501V17H73.5944V9.19647H74.6424L74.723 10.4057C75.0293 9.5673 75.8516 9.01912 76.9479 9.01912C77.1898 9.01912 77.3994 9.03524 77.6735 9.09973Z'
                fill='white'
              />
              <path
                d='M95.4271 20.4248L96.1214 12.2353L97.174 12.6851L96.7325 17.6162C96.6928 18.1604 96.6172 18.7066 96.5184 19.3482C96.8841 18.8207 97.4317 18.1956 97.6072 17.99L100.881 14.2691L101.933 14.7189L101.492 19.65C101.46 20.0925 101.372 20.7912 101.278 21.3819C101.679 20.8523 101.785 20.687 102.366 20.0238L105.64 16.3028L106.707 16.759L101.209 22.8957L100.216 22.4712L100.659 17.3306C100.709 16.7208 100.781 16.2253 100.876 15.7574C100.607 16.0985 100.305 16.4778 99.8587 16.9884L96.4501 20.862L95.4271 20.4248Z'
                fill='white'
              />
              <path
                d='M110.838 23.9277C112.325 22.062 114.712 21.7583 116.502 23.1856C118.292 24.6128 118.528 27.007 117.04 28.8728C115.563 30.726 113.176 31.0296 111.386 29.6024C109.596 28.1751 109.36 25.7809 110.838 23.9277ZM111.73 24.6187C110.584 26.0559 110.698 27.7755 112.009 28.8208C113.307 29.856 115.022 29.5938 116.168 28.1567C117.293 26.7447 117.177 25.0024 115.879 23.9672C114.568 22.9219 112.856 23.2068 111.73 24.6187Z'
                fill='white'
              />
              <path
                d='M128.447 35.4906L127.669 36.1184L127.285 35.6416C126.383 34.5249 125.053 34.4172 123.899 35.3487L120.436 38.1433L119.737 37.2775L125.81 32.3769L126.468 33.1925L125.578 34.0146C126.423 33.7265 127.366 34.0222 128.054 34.8754C128.206 35.0636 128.325 35.2368 128.447 35.4906Z'
                fill='white'
              />
              <path
                d='M126.555 47.0689L126.045 46.0806L136.486 40.6838L136.997 41.6721L129.907 45.3366L135.264 46.9233L135.909 48.1694L131.767 46.9341L128.984 51.7668L128.391 50.621L130.717 46.6237L128.632 45.9954L126.555 47.0689Z'
                fill='white'
              />
              <path
                d='M133.522 69.1151L133.396 68.0261L140.219 67.2361L140.039 65.6826L140.968 65.575L141.148 67.1286L143.598 66.8448L143.724 67.9339L141.274 68.2176L141.454 69.7712L140.525 69.8787L140.345 68.3252L133.522 69.1151Z'
                fill='white'
              />
              <path
                d='M137.9 76.9124C140.276 77.139 141.834 78.9719 141.617 81.2511C141.399 83.5302 139.523 85.0357 137.147 84.8091C134.788 84.5842 133.23 82.7512 133.447 80.472C133.664 78.1929 135.541 76.6875 137.9 76.9124ZM137.809 78.0375C135.98 77.863 134.601 78.8977 134.442 80.5669C134.285 82.2201 135.441 83.5127 137.27 83.6872C139.068 83.8586 140.464 82.8093 140.621 81.1562C140.781 79.487 139.607 78.2089 137.809 78.0375Z'
                fill='white'
              />
              <path
                d='M135.752 92.5511C137.753 93.2758 138.939 95.1628 138.16 97.3154C137.698 98.5888 136.756 99.3449 135.509 99.425L136.941 100.064L136.612 100.973L129.502 98.3984C127.319 97.6078 126.399 95.697 127.179 93.5444C127.86 91.6646 129.398 90.73 131.276 91.0844L130.898 92.1304C129.633 91.9295 128.606 92.5865 128.128 93.9054C127.585 95.4062 128.238 96.7746 129.769 97.3291L131.513 97.9605C130.663 97.0869 130.424 95.8516 130.88 94.5933C131.638 92.5013 133.751 91.8264 135.752 92.5511ZM135.389 93.6026C133.888 93.0591 132.325 93.5391 131.765 95.0853C131.189 96.6771 132 98.0342 133.577 98.6052C135.138 99.1707 136.62 98.6784 137.202 97.0715C137.773 95.4949 136.874 94.1406 135.389 93.6026Z'
                fill='white'
              />
              <path
                d='M123.835 107.777C125.111 105.877 127.331 105.522 129.365 106.888C131.386 108.246 131.933 110.439 130.692 112.286C129.515 114.039 127.47 114.394 125.636 113.163L125.181 112.857L128.642 107.704C127.018 106.71 125.55 106.929 124.615 108.321C123.905 109.378 123.902 110.366 124.597 111.183L124.003 112.066C122.872 110.801 122.81 109.303 123.835 107.777ZM129.903 111.756C130.721 110.538 130.457 109.195 129.293 108.181L126.471 112.383C127.715 113.219 129.085 112.974 129.903 111.756Z'
                fill='white'
              />
              <path
                d='M116.116 117.333L116.897 116.564L121.715 121.459L122.829 120.362L123.485 121.028L122.371 122.125L124.101 123.884L123.32 124.653L121.589 122.894L120.475 123.991L119.819 123.325L120.933 122.228L116.116 117.333Z'
                fill='white'
              />
              <path
                d='M109.148 123.183L110.081 122.578L116.469 132.425L115.536 133.03L112.649 128.58C112.739 129.637 112.283 130.682 111.187 131.393C109.469 132.507 108.005 131.939 106.935 130.289L104.337 126.285L105.271 125.679L107.736 129.48C108.728 131.009 109.796 131.085 110.81 130.427C112.217 129.514 112.272 127.999 111.456 126.741L109.148 123.183Z'
                fill='white'
              />
              <path
                d='M94.9586 130.25C97.1171 129.487 99.1094 130.526 99.9265 132.837C100.738 135.132 99.8684 137.218 97.7707 137.96C95.7794 138.664 93.9267 137.729 93.1902 135.647L93.0075 135.13L98.8596 133.06C98.1493 131.293 96.8414 130.593 95.2605 131.152C94.0597 131.577 93.4672 132.368 93.5376 133.437L92.5344 133.792C92.3813 132.102 93.2257 130.863 94.9586 130.25ZM97.4535 137.063C98.8368 136.574 99.4263 135.34 99.098 133.831L94.3251 135.519C94.825 136.933 96.0703 137.552 97.4535 137.063Z'
                fill='white'
              />
              <path
                d='M81.8259 141.438L81.6967 140.447L82.3042 140.368C83.7272 140.182 84.5135 139.104 84.3218 137.634L83.7468 133.221L84.85 133.077L85.8583 140.815L84.8191 140.951L84.5829 139.762C84.3874 140.633 83.6429 141.283 82.5557 141.424C82.3159 141.456 82.106 141.467 81.8259 141.438Z'
                fill='white'
              />
            </svg>
          </div>
        </main>
        <footer className='hidden flex-col items-center justify-between gap-4 rounded-[1rem] bg-[#48484873] px-[20px] py-[1.125rem] backdrop-blur-[30px] sm:flex sm:px-8 md:flex-row'>
          {/* xxl:text-[clamp(1.3125rem,-0.3023rem+1.2919vw,3rem)] */}
          <p className='text-[14px] leading-[166%] sm:text-[clamp(0.75rem,0.3936rem+0.7426vw,1.3125rem)] md:max-w-[37vw] smh:text-[clamp(0.875rem,0.339rem+1.714vh,1.25rem)]'>
            At Step By Tech, we drive innovation by blending creativity with cutting-edge technology to deliver
            transformative solutions. Our expertise spans diverse industries, turning visions into impactful realities.
            Together, we shape a smarter, more connected future.
          </p>
          <button
            onClick={() => {
              document.body.classList.add("talk-modal-open");
              document.body.classList.add("overflow-hidden");
              document.body.setAttribute("data-lenis-prevent", "true");
              lenis?.start();
            }}
            className='flex h-[3.875rem] w-[15.625rem] items-center justify-between gap-4 rounded-[1.875rem] bg-black py-2 pl-[2.375rem] pr-[.5rem] text-[1.125rem] font-bold text-white'
          >
            <span className='uppercase'>Let&apos;s Talk</span>
            <div className='flex h-full items-center justify-center rounded-full bg-white px-[1.625rem]'>
              <svg
                className='h-auto w-4'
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
        </footer>
      </div>
      <div className='mobile-text mx-2 flex rounded-[28px] bg-black px-[40px] pb-4 pt-[37px] text-white sm:hidden'>
        <footer className='flex flex-col items-center justify-between gap-8 rounded-[16px] text-center'>
          <p className='text-[14px] leading-[130%]'>
            At Step By Tech, we drive innovation by blending creativity with cutting-edge technology to deliver
            transformative solutions. Our expertise spans diverse industries, turning visions into impactful realities.
            Together, we shape a smarter, more connected future.
          </p>
          <button
            onClick={() => {
              document.body.classList.add("talk-modal-open");
              document.body.classList.add("overflow-hidden");
              document.body.setAttribute("data-lenis-prevent", "true");
              lenis?.start();
            }}
            className='flex h-[62px] w-[250px] items-center justify-between gap-4 rounded-[30px] border border-[#494949] bg-black py-2 pl-[38px] pr-[8px] text-[1.125rem] font-bold text-white'
          >
            <span className='uppercase'>Let&apos;s Talk</span>
            <div className='flex h-full items-center justify-center rounded-full bg-white px-[25px]'>
              <svg width='17' height='14' viewBox='0 0 17 14' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M16.8456 1.63536C16.8456 1.16223 16.3418 0.778675 15.7204 0.778675L5.59354 0.778675C4.9721 0.778675 4.46833 1.16223 4.46833 1.63536C4.46833 2.1085 4.9721 2.49205 5.59354 2.49205H14.5952V9.34557C14.5952 9.8187 15.0989 10.2023 15.7204 10.2023C16.3418 10.2023 16.8456 9.8187 16.8456 9.34557L16.8456 1.63536ZM2.21654 13.1282L16.516 2.24113L14.9247 1.02959L0.625259 11.9167L2.21654 13.1282Z'
                  fill='black'
                />
              </svg>
            </div>
          </button>
        </footer>
      </div>
    </>
  );
}
