import { useEffect } from "react";
import { split } from "@/src/lib/splitType";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TargetElement } from "split-type";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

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
  //   const desTl = () => {
  //     const tl = gsap.timeline({
  //       defaults: {
  //         ease: (i) => 1 - Math.pow(1 - i, 4),
  //       },
  //       // paused: true,
  //     });

  //     split("p.des", "lines");
  //     gsap.set("p.des .line", { y: "100%", opacity: 0 });
  //     tl.fromTo(
  //       "p.des .line",
  //       {
  //         opacity: 0,
  //         filter: "blur(15px)",
  //         z: -200,
  //         y: 20,
  //       },
  //       {
  //         filter: "blur(0px)",
  //         // duration: 1,
  //         opacity: 1,
  //         z: 0,
  //         y: 0,
  //         stagger: 0.1,
  //       },
  //     );

  //     ScrollTrigger.create({
  //       trigger: "p.des",
  //       markers: false,
  //       start: "top 50%",
  //       animation: tl,
  //       // toggleActions: "play reverse play reverse",
  //     });
  //   };
  const desTl = () => {
    const tl = gsap.timeline();
    const texts = document.querySelectorAll(".des-text");
    texts.forEach((text) => {
      split(text as TargetElement, "lines", "outer-line");
      split(text.querySelectorAll(".line") as TargetElement, "lines", "inner-line");
      //   gsap.set(text, { y: "100%", opacity: 0 });
      gsap.set(text.querySelectorAll(".line"), { paddingBottom: "8px", marginBottom: "-8px" });
    });
    gsap.set(".line", {
      overflow: "hidden",
    });
    gsap.set([texts[1].querySelectorAll(".inner-line"), texts[2].querySelectorAll(".inner-line")], {
      // opacity: 0,
      y: "100%",
    });
    // tl.add("start", 0);
    // tl.add(() => {
    //   if (tl.scrollTrigger!.direction === 1) {
    //     gsap.to(texts[0].querySelectorAll(".inner-line"), {
    //       y: "-102%",
    //       // opacity: 1,
    //       duration: 1,
    //       // stagger: 0.1,
    //     });
    //     gsap.to(texts[1].querySelectorAll(".inner-line"), {
    //       y: "0%",
    //       // opacity: 1,
    //       duration: 1,
    //       delay: 0.5,
    //       // stagger: 0.1,
    //     });
    //   } else {
    //     gsap.to(texts[0].querySelectorAll(".inner-line"), {
    //       y: "0%",
    //       // opacity: 1,
    //       duration: 1,
    //       delay: 0.5,
    //       // stagger: 0.1,
    //     });
    //     gsap.to(texts[1].querySelectorAll(".inner-line"), {
    //       y: "100%",
    //       // opacity: 1,
    //       duration: 1,
    //       // stagger: 0.1,
    //     });
    //   }
    // })
    //   .to({}, { duration: 1 })
    //   .add(() => {
    //     if (tl.scrollTrigger!.direction === 1) {
    //       gsap.to(texts[1].querySelectorAll(".inner-line"), {
    //         y: "-102%",
    //         // opacity: 1,
    //         duration: 1,
    //         delay: 0.5,
    //         // stagger: 0.1,
    //       });
    //       gsap.to(texts[2].querySelectorAll(".inner-line"), {
    //         y: "0%",
    //         // opacity: 1,
    //         duration: 1,
    //         delay: 1,
    //         // stagger: 0.1,
    //       });
    //     } else {
    //       gsap.to(texts[1].querySelectorAll(".inner-line"), {
    //         y: "0%",
    //         // opacity: 1,
    //         duration: 1,
    //         delay: 1,
    //         // stagger: 0.1,
    //       });
    //       gsap.to(texts[2].querySelectorAll(".inner-line"), {
    //         y: "100%",
    //         // opacity: 1,
    //         duration: 1,
    //         delay: 0.5,
    //         // stagger: 0.1,
    //       });
    //     }
    //   })
    //   .to({}, { duration: 1 });

    // ScrollTrigger.create({
    //   trigger: ".about-text-wrapper",
    //   start: "top 0%",
    //   markers: true,
    //   scrub: true,
    //   pin: true,
    //   //   toggleActions: "play reverse play reverse",
    //   animation: tl,
    // });

    tl.to(texts[0].querySelectorAll(".inner-line"), {
      y: "-102%",
      // opacity: 1,
      duration: 1,
      // stagger: 0.1,
    })
      .to(
        texts[1].querySelectorAll(".inner-line"),
        {
          y: "0%",
          // opacity: 1,
          duration: 1,
          // stagger: 0.1,
        },
        // "+=0.5",
      )
      .to(
        texts[1].querySelectorAll(".inner-line"),
        {
          y: "-102%",
          // opacity: 1,
          duration: 1,
          // stagger: 0.1,
        },
        "+=1",
      )
      .to(
        texts[2].querySelectorAll(".inner-line"),
        {
          y: "0%",
          // opacity: 1,
          duration: 1,
          // stagger: 0.1,
        },
        "-=.75",
      );

    ScrollTrigger.create({
      trigger: ".about-text-wrapper",
      start: "top 0%",
      markers: false,
      scrub: true,
      pin: true,
      toggleActions: "play reverse play reverse",
      animation: tl,
    });
  };
  useGSAP(() => {
    titleTl();
    desTl();
  }, []);
  return (
    <div className='mb-[40px] mt-[200px] sm:mt-[clamp(21.875rem,17.9146rem+8.2508vw,28.125rem)]'>
      <div className='about-text-wrapper relative flex h-screen w-full flex-col items-center justify-center gap-[50px]'>
        <Image
          src='/about-circles.png'
          alt=''
          width={1900}
          height={900}
          className='pointer-events-none absolute left-0 top-0 size-full select-none object-cover'
        />
        <div className='title-text flex flex-col items-center justify-center gap-5 px-[30px] text-center sm:px-0'>
          <h2 className='text-[42px] font-normal leading-[93%] sm:text-[clamp(4.375rem,3.1869rem+2.4752vw,6.25rem)]'>
            Who we Are ?
          </h2>
          <p className='text-[clamp(1.125rem,0.8874rem+0.495vw,1.5rem)] leading-[116%]'>
            Innovators driving impactful solutions through technology and creativity.
          </p>
        </div>
        <div className='relative mx-auto sm:max-w-[73%]'>
          <p className='des-text mx-auto px-[15px] text-center text-[22px] font-extralight leading-[100%] text-[#00000099] sm:px-0 sm:text-[clamp(1.5rem,-0.2049rem+3.5519vw,3.125rem)] xl:text-[50px]'>
            At Step by Tech, our mission is to empower businesses by delivering innovative, reliable, and scalable
            technology solutions. We strive to transform ideas into impactful realities, leveraging cutting-edge
            advancements to drive growth, efficiency, and success across industries. Through collaboration and
            creativity, we aim to shape a smarter, more connected future
          </p>
          <p className='des-text absolute left-0 top-0 px-[15px] text-center text-[22px] font-extralight leading-[100%] text-[#00000099] sm:px-0 sm:text-[clamp(1.5rem,-0.2049rem+3.5519vw,3.125rem)] xl:text-[50px]'>
            At Step by Tech, our vision is to be a global leader in technology innovation, creating transformative
            solutions that inspire progress and redefine possibilities. We aim to build a future where technology
            seamlessly empowers businesses and individuals to achieve their full potential.
          </p>
          <p className='des-text absolute left-0 top-0 px-[15px] text-center text-[22px] font-extralight leading-[100%] text-[#00000099] sm:px-0 sm:text-[clamp(1.5rem,-0.2049rem+3.5519vw,3.125rem)] xl:text-[50px]'>
            At Step by Tech, our goal is to deliver exceptional technology solutions that drive innovation, enhance user
            experiences, and create measurable value for our clients. We aim to consistently exceed expectations by
            staying ahead of industry trends and fostering long-term partnerships built on trust and excellence.
          </p>
        </div>
      </div>
    </div>
  );
}
