"use client";
import Image from "next/image";
import { useEffect } from "react";
import { fadeIn } from "@/src/lib/animations";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/src/components/ui/carousel";
import Link from "next/link";

const SliderItem = ({ img, href }: { img: { src: string; alt: string }; href?: string }) => {
  if (href === undefined) {
    return (
      <div className='mx-auto flex h-[112px] w-full max-w-[400px] items-center justify-center rounded-[2rem] border border-[#0000005E] px-[20px] sm:mx-0 sm:h-[clamp(7.5rem,5.1393rem+4.918vw,9.75rem)] sm:w-[clamp(9.375rem,-4.1939rem+28.2686vw,29.375rem)] sm:max-w-none'>
        <Image src={img.src} alt={img.alt} className='w-full max-w-[220px] xl:max-w-[14rem]' width={275} height={100} />
      </div>
    );
  } else {
    return (
      <Link
        href={href ? href : ""}
        target='_blank'
        className='mx-auto flex h-[112px] w-full max-w-[400px] items-center justify-center rounded-[2rem] border border-[#0000005E] px-[20px] sm:mx-0 sm:h-[clamp(7.5rem,5.1393rem+4.918vw,9.75rem)] sm:w-[clamp(9.375rem,-4.1939rem+28.2686vw,29.375rem)] sm:max-w-none'
      >
        <Image src={img.src} alt={img.alt} className='w-full max-w-[220px] xl:max-w-[14rem]' width={275} height={100} />
      </Link>
    );
  }
};

export default function Clients() {
  useEffect(() => {
    fadeIn([".clients-header h2"], ".clients-header", "words");
    fadeIn([".clients-header p"], ".clients-header", "lines", { delay: 0.5, stagger: 0.1 });
  }, []);
  return (
    <div className='mx-[20px] mt-[5rem] flex max-w-[1500px] sm:mx-[100px] sm:my-[11.875rem] xl:mx-auto xl:max-w-[80%]'>
      <div className='mx-auto flex w-full flex-col items-center gap-[4.75rem] text-center'>
        <header className='clients-header flex flex-col items-center gap-[3.125rem]'>
          <h2 className='text-[clamp(3.75rem,2.0833rem+3.4722vw,6.25rem)] leading-[93%]'>Our Client</h2>
          <p className='text-[22px] leading-[120%] sm:text-[clamp(1.3125rem,0.8542rem+0.9549vw,2rem)]'>
            At Step by Tech, we proudly collaborate with clients across diverse industries, turning their ideas into
            reality through innovative technology solutions. From startups to established businesses, we deliver
            excellence every step of the way
          </p>
        </header>
        <div className='hidden flex-wrap justify-center gap-x-5 gap-y-7 sm:flex'>
          <SliderItem img={{ src: "/clients/aqxom-2.png", alt: "" }} href='http://axqom.com/' />
          <SliderItem img={{ src: "/clients/exyar-2.png", alt: "" }} href='https://exyar.com/' />
          <SliderItem img={{ src: "/clients/unity-new.png", alt: "" }} />
          <SliderItem img={{ src: "/clients/xygma-new.png", alt: "" }} />
          <SliderItem img={{ src: "/clients/vidnik-new.png", alt: "" }} href='https://www.vidnik.com' />
        </div>
        <Carousel className='relative mx-auto block w-full sm:hidden'>
          <CarouselContent className=''>
            <CarouselItem>
              <SliderItem img={{ src: "/clients/aqxom-2.png", alt: "" }} href='http://axqom.com/' />
            </CarouselItem>
            <CarouselItem>
              <SliderItem img={{ src: "/clients/exyar-2.png", alt: "" }} href='https://exyar.com/' />
            </CarouselItem>
            <CarouselItem>
              <SliderItem img={{ src: "/clients/unity-new.png", alt: "" }} />
            </CarouselItem>
            <CarouselItem>
              <SliderItem img={{ src: "/clients/xygma-new.png", alt: "" }} />
            </CarouselItem>
            <CarouselItem>
              <SliderItem img={{ src: "/clients/vidnik-new.png", alt: "" }} href='https://www.vidnik.com' />
            </CarouselItem>
          </CarouselContent>
          <div className='mt-[40px] flex items-center justify-center gap-4'>
            <CarouselPrevious className='static size-[60px] translate-x-0 translate-y-0 border-4 border-[#DAC8FF] bg-[#000000] text-white sm:border-8 [&_svg]:size-4' />
            <CarouselNext className='static size-[60px] translate-x-0 translate-y-0 border-4 border-[#DAC8FF] bg-[#000000] text-white sm:border-8 [&_svg]:size-4' />
          </div>
        </Carousel>
      </div>
    </div>
  );
}
