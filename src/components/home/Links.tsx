"use client";
import { split } from "@/src/lib/splitType";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Links() {
  useEffect(() => {
    split(".text-content h3", "words");
    split(".text-content p", "words");
    const images = document.querySelectorAll(".links-wrapper img");
    const tl = gsap.timeline({
      defaults: {
        ease: (i) => 1 - Math.pow(1 - i, 4),
      },
    });
    tl.fromTo(
      images,
      {
        opacity: 0,
        y: 50,
        filter: "blur(10px)",
      },
      {
        filter: "blur(0px)",
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: {
          grid: [1, 10],
          from: 7,
          axis: "x",
          // amount: 1.5,
          each: 0.05,
        },
        ease: (i) => 1 - Math.pow(1 - i, 4),
      },
    ).fromTo(
      [".text-content h3 .word", ".text-content p .word"],
      {
        filter: "blur(10px)",
        y: 20,
        opacity: 0,
      },
      {
        filter: "blur(0px)",
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.01,
      },
      "-=.85",
    );
    ScrollTrigger.create({
      trigger: ".links-wrapper",
      start: "top 50%",
      toggleActions: "play reverse play reverse",
      animation: tl,
    });
  }, []);
  return (
    <div
      id='services'
      className='mx-[40px] flex max-w-[1440px] flex-col items-center justify-between py-[40px] md:mx-[100px] lg:mx-auto'
    >
      <div className='links-wrapper grid grid-cols-10 gap-[clamp(0.75rem,-0.75rem+3.125vw,3rem)]'>
        <div className='flex translate-y-[80px] flex-col gap-[50px]'>
          <Image
            src='/links/discord.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
          <Image
            src='/links/spotify.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
        </div>
        <div className='flex translate-y-[40px] flex-col gap-[50px]'>
          <Image
            src='/links/ulysses.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
          <Image
            src='/links/active-campaign.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
        </div>
        <Image
          src='/links/twitter.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[80px] rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
        />
        <Image
          src='/links/zapier.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[40px] rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
        />
        <Image
          src='/links/stripe.svg'
          alt='Discord'
          width={96}
          height={96}
          className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
        />
        <Image
          src='/links/slack.svg'
          alt='Discord'
          width={96}
          height={96}
          className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
        />
        <Image
          src='/links/instagram.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[40px] rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
        />
        <Image
          src='/links/facebook.svg'
          alt='Discord'
          width={96}
          height={96}
          className='translate-y-[80px] rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
        />
        <div className='flex translate-y-[40px] flex-col gap-[50px]'>
          <Image
            src='/links/ia-writer.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
          <Image
            src='/links/youtube.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
        </div>
        <div className='flex translate-y-[80px] flex-col gap-[50px]'>
          <Image
            src='/links/feedly.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
          <Image
            src='/links/google-analystics.svg'
            alt='Discord'
            width={96}
            height={96}
            className='rounded-[24px] shadow-[0px_25px_50px_-12px_#00000040]'
          />
        </div>
      </div>
      <div className='text-content flex flex-col items-center gap-[40px] py-[40px]'>
        <h3 className='text-[36px] font-bold'>Our Tech Arsenal</h3>
        <p className='text-center text-[24px] leading-[150%] text-[#334155]'>
          We leverage a diverse and cutting-edge tech stack to deliver innovative, scalable, and efficient solutions.
          From development frameworks to advanced tools, <br />
          we use the best technologies to bring your ideas to life.
        </p>
      </div>
    </div>
  );
}
