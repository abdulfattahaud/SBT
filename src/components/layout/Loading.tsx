import Image from "next/image";
import { useEffect } from "react";
import { gsap } from "gsap";

export default function Loading() {
  useEffect(() => {
    gsap.config({ force3D: true });
    const tl = gsap.timeline();
    const mm = gsap.matchMedia();
    mm.add("screen and (min-width: 768px)", () => {
      tl.set("html", {
        cursor: "wait",
      }).set(".home-main", {
        margin: 0,
        borderRadius: 0,
        // height: "calc(100vh - 76px)",
        padding: "4.25rem 6.5rem",
      });
      tl.to(
        ".logo",
        {
          duration: 0.5,
          opacity: 1,
        },
        "<",
      )
        .to(
          ".logo img",
          {
            yPercent: -140,
            duration: 1.2,
            ease: "expo.inOut",
          },
          ">.25",
        )
        .to(
          ".col",
          {
            yPercent: -110,
            // duration: ,
            duration: 1.2,
            ease: "expo.inOut",
            stagger: 0.05,
          },
          "< 0.25",
        )
        .to(
          ".home-main",
          {
            // height: "auto",
            margin: "2.375rem 2.125rem",
            padding: "1.875rem",
            borderRadius: "2.125rem",
            duration: 1.2,
            ease: "expo.inOut",
          },
          "<0.5",
        );
      tl.set("html", {
        cursor: "auto",
      });
    });
    mm.add("screen and (max-width: 767px)", () => {
      tl.set("html", {
        cursor: "wait",
      }).set(".home-main", {
        margin: 0,
        borderRadius: 0,
        // height: "calc(100vh - 76px)",
        padding: "8px",
      });
      tl.to(
        ".logo",
        {
          duration: 0.5,
          opacity: 1,
        },
        "<",
      )
        .to(
          ".logo img",
          {
            yPercent: -140,
            duration: 1.2,
            ease: "expo.inOut",
          },
          ">.25",
        )
        .to(
          ".col",
          {
            yPercent: -110,
            // duration: ,
            duration: 1.2,
            ease: "expo.inOut",
            stagger: 0.05,
          },
          "< 0.25",
        )
        .to(
          ".home-main",
          {
            // height: "auto",
            margin: "8px",
            padding: "30px 8px",
            borderRadius: "33px",
            duration: 1.2,
            ease: "expo.inOut",
          },
          "<0.5",
        );
      tl.set("html", {
        cursor: "auto",
      });
    });
  }, []);
  return (
    <div className='loading-screen pointer-events-none fixed left-0 top-0 z-[1000] grid h-screen w-full grid-cols-4 *:border-r-[0.5px] *:border-[#FFFFFF54] *:bg-black'>
      <div className='col border-l-[0.5px]'></div>
      <div className='col'></div>
      <div className='col'></div>
      <div className='col'></div>
      <div className='logo absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform overflow-hidden border-none !bg-transparent opacity-0'>
        <Image
          src={"/logo.png"}
          alt='Step By Tech Logo'
          width={140}
          height={140}
          className='size-[5rem] md:size-[clamp(6.25rem,4.6658rem+3.3003vw,8.75rem)]'
        />
      </div>
    </div>
  );
}
