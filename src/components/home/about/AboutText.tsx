import { useEffect } from "react";
import { split } from "@/src/lib/splitType";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutText() {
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
    titleTl();
    desTl();
  }, []);
  return (
    <div className=''>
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
    </div>
  );
}
