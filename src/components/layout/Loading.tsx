import Image from "next/image";
import { useEffect } from "react";
import { gsap } from "gsap";

export default function Loading() {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.set("html", {
      cursor: "wait",
    }).set(".home-main", {
      margin: 0,
      borderRadius: 0,
      //   calc(100vh - 76px)
      height: "100vh",
      padding: "68px 104px",
    });
    tl.to(
      ".logo",
      {
        duration: 1,
        opacity: 1,
      },
      "<"
    )
      .to(
        ".logo img",
        {
          yPercent: -140,
          duration: 1.6,
          ease: "expo.inOut",
        },
        ">.25"
      )
      .to(
        ".col",
        {
          yPercent: -110,
          // duration: ,
          duration: 1.6,
          ease: "expo.inOut",
          stagger: 0.05,
        },
        "< 0.25"
      )
      .to(
        ".home-main",
        {
          height: "calc(100vh - 76px)",
          margin: "38px 34px",
          padding: "30px 70px",
          borderRadius: "34px",
          duration: 1.6,
          ease: "expo.inOut",
        },
        "<0.5"
      );
    tl.set("html", {
      cursor: "auto",
    });
  }, []);
  return (
    <div className="loading-screen grid grid-cols-4 pointer-events-none *:bg-black *:border *:border-[#FFFFFF54] h-screen z-[1000] fixed top-0 left-0 w-full">
      <div className="col"></div>
      <div className="col"></div>
      <div className="col"></div>
      <div className="col"></div>
      <div className="absolute !bg-transparent logo opacity-0 overflow-hidden top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-none">
        <Image
          src={"/logo.png"}
          alt="Step By Tech Logo"
          width={140}
          height={140}
          className="size-[5rem] md:size-[clamp(6.25rem,4.6658rem+3.3003vw,8.75rem)] "
        />
      </div>
    </div>
  );
}
