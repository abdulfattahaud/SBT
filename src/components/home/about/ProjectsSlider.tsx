"use client";
import Image from "next/image";
import { gsap } from "gsap";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/src/components/ui/carousel";
import { useEffect, useRef, useState } from "react";
import { split } from "@/src/lib/splitType";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SliderItem {
  title: string;
  des: string;
  pText: string;
  index: string;
  image: { src: string; alt: string };
}

const sliderData: SliderItem[] = [
  {
    title: "UI/UX design",
    des: "Designing Experiences That Delight",
    pText: `
    At Step by Tech, we believe great design is the foundation of exceptional user experiences. Our UI/UX design process begins with understanding your users and their needs. From wireframes to prototypes, we focus on crafting intuitive, visually appealing interfaces that drive engagement and usability. By blending creativity with functionality, we ensure every interaction leaves a lasting impression.
    `,
    image: {
      src: "/projects/01.png",
      alt: "slider-01",
    },
    index: "01",
  },
  {
    title: "Motion / 3D",
    des: "Bringing Ideas to Life in Motion",
    pText: `
    At Step by Tech, we specialize in creating stunning motion graphics and 3D animations that captivate and inspire. Our process begins with understanding your vision and crafting dynamic visuals that align with your brand identity. From concept to final render, we combine creativity and cutting-edge technology to deliver immersive experiences that elevate your storytelling and engage your audience.
    `,
    image: {
      src: "/projects/02.png",
      alt: "slider-02",
    },
    index: "02",
  },
  {
    title: "Graphic design",
    des: "Designing Visuals That Speak Volumes",
    pText: `
    At Step by Tech, our graphic design process is all about turning ideas into impactful visuals. We collaborate closely with you to understand your brand’s identity and message, creating designs that resonate with your audience. From logos and branding to marketing materials, we combine creativity, precision, and modern design trends to deliver compelling visuals that make your brand stand out.
    `,
    image: {
      src: "/projects/03.png",
      alt: "slider-03",
    },
    index: "03",
  },
  {
    title: "Product branding",
    des: "Building Brands That Leave a Lasting Impression",
    pText: `
    At Step by Tech, we help you craft a powerful and cohesive brand identity that resonates with your audience. Our product branding process includes in-depth market research, creative strategy, and visual storytelling to ensure your brand stands out in a competitive market. From logos and color palettes to messaging and tone, we align every element to reflect your vision and values, creating a brand that inspires trust and loyalty.
    `,
    image: {
      src: "/projects/04.png",
      alt: "slider-04",
    },
    index: "04",
  },
];

const SliderCard = ({ title, index, des, pText, image }: SliderItem) => {
  const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });
  const [played, setPlayed] = useState(false);
  const contentBoxRef = useRef<HTMLDivElement>(null);
  const item = useRef<HTMLDivElement>(null);

  const showText = () => {
    gsap.config({ force3D: true });
    if (played) {
      tl.fromTo(
        contentBoxRef.current!.querySelectorAll(".hidden-text p .line"),
        {
          opacity: 1,
          y: "0%",
        },
        {
          y: "-100%",
          opacity: 0,
          duration: 0.5,
          // stagger: 0.025,
        },
      )
        .to(
          contentBoxRef.current!.querySelector("img"),
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            filter: "blur(0px)",
          },
          "-=0.5",
        )
        .to(
          item.current?.querySelector(".arr") as Element,
          {
            rotate: 0,
          },
          0,
        );
      setPlayed(false);
      return;
    } else {
      tl.to(contentBoxRef.current!.querySelector("img"), {
        scale: 0.85,
        opacity: 0.3,
        filter: "blur(10px)",
      })
        .fromTo(
          contentBoxRef.current!.querySelectorAll(".hidden-text p .line"),
          {
            y: "100%",
            opacity: 0,
          },
          {
            y: "0%",
            opacity: 1,
            duration: 0.4,
            stagger: 0.025,
          },
          "-=0.4",
        )
        .to(
          item.current?.querySelector(".arr") as Element,
          {
            rotate: 180,
            duration: 0.5,
            // ease: ''
          },
          0,
        );
      setPlayed(true);
      return;
    }
  };
  useEffect(() => {
    split(".hidden-text p", "lines");
    if (!contentBoxRef.current) return;
    gsap.set(contentBoxRef.current.querySelector(".hidden-text p .line"), {
      opacity: 0,
    });
  }, []);
  return (
    <div
      ref={item}
      className='flex h-full max-w-full flex-col gap-[32px] rounded-[56px] bg-[#DAC8FF8F] p-[30px] even:bg-[#FECDFF52] sm:p-[clamp(1.5rem,0.8333rem+1.3889vw,2.5rem)]'
    >
      <header className='flex items-center justify-between'>
        <h4
          className='font-anton text-[clamp(2.5rem,1.8333rem+1.3889vw,3.5rem)] font-bold leading-[128%]'
          style={{
            letterSpacing: "-1.12px",
          }}
        >
          {index}
        </h4>
        <button
          onClick={() => showText()}
          className='flex h-[clamp(2.625rem,1.375rem+2.6042vw,4.5rem)] w-[clamp(3.625rem,2.375rem+2.6042vw,5.5rem)] items-center justify-center rounded-[50px] bg-white'
        >
          <svg
            className='arr size-[clamp(0.75rem,0.5833rem+0.3472vw,1rem)]'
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
        </button>
      </header>
      <div className='flex flex-col gap-2'>
        <h3 className='text-[clamp(1.25rem,1.0833rem+0.3472vw,1.5rem)] font-bold capitalize leading-[133%]'>{title}</h3>
        <p className='text-[clamp(1rem,0.8333rem+0.3472vw,1.25rem)] font-normal capitalize leading-[140%]'>{des}</p>
      </div>
      <div
        className='content-box relative mt-auto h-[clamp(12.5rem,5.3435rem+30.5344vw,20rem)] sm:mt-0 sm:h-[300px]'
        ref={contentBoxRef}
      >
        <Image
          src={image.src}
          width={520}
          height={390}
          alt={image.alt}
          className='absolute left-0 top-0 size-full rounded-[32px] object-cover'
        />
        <div className='hidden-text absolute left-0 top-0'>
          <p className='text-[10px] font-semibold leading-[162%] *:opacity-0 sm:text-base'>{pText}</p>
        </div>
      </div>
    </div>
  );
};

export default function ProjectsSlider() {
  useEffect(() => {
    const tl2 = gsap.timeline();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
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
    });
    mm.add("(max-width: 767px)", () => {
      tl2
        .to(".curve-line-2", {
          clipPath: "polygon(94% 0%, 100% 0%, 100% 30%, 94% 30%)",
          ease: "none",
        })
        .to(".curve-line-2", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 30%, 0% 30%)",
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
    });
  }, []);
  return (
    <div className='relative mx-auto max-w-[1440px]'>
      <div className='relative flex min-h-screen items-center justify-center overflow-hidden p-[60px_10px_20px_20px] pt-[60px] md:p-[120px_80px_30px] lg:p-[180px_120px_80px]'>
        <Image
          src='/grade.png'
          alt='grade'
          width={1400}
          height={1400}
          className='absolute left-0 top-0 z-[-1] h-full w-full object-contain'
        />
        {/* <div className='line relative z-0 mb-[250px] h-[4px] w-full bg-[#854CFF]'>
          <div className='curve-line absolute bottom-0 right-[-46px] h-[264px] w-[62px] rounded-br-[48px] border-4 border-[#854CFF] border-l-transparent md:right-[-52px]'></div>
          <div className='curve-line absolute left-[clamp(-2.25rem,-1.4583rem+-1.6493vw,-3.4375rem)] top-0 h-[550px] w-[54px] rounded-l-[48px] border-4 border-[#854CFF] border-r-transparent md:left-[-52px]'></div>
        </div> */}
        <Carousel
          opts={{
            align: "start",
          }}
          plugins={[WheelGesturesPlugin({ forceWheelAxis: "x" })]}
          className='flex w-full flex-col justify-between gap-[20px] sm:w-auto'
        >
          <CarouselContent className='sm:items-end'>
            {sliderData.map((item, index) => (
              <CarouselItem key={index} className='w-full md:basis-1/2 md:pl-[88px] md:odd:mb-[50px]'>
                <SliderCard {...item} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className='flex items-center justify-center gap-4'>
            <CarouselPrevious className='static size-[60px] translate-x-0 translate-y-0 border-4 border-[#DAC8FF] bg-[#000000] text-white sm:size-[100px] sm:border-8 [&_svg]:size-6 sm:[&_svg]:size-8' />
            <CarouselNext className='static size-[60px] translate-x-0 translate-y-0 border-4 border-[#DAC8FF] bg-[#000000] text-white sm:size-[100px] sm:border-8 [&_svg]:size-6 sm:[&_svg]:size-8' />
          </div>
        </Carousel>

        {/* <div className='embla__container slider-wrapper relative z-[1] mb-[300px] w-full items-start'>
            {sliderData.map((item, index) => (
              <div key={index} className='embla__slide mx-[20px] first:ml-0 last:mr-0'>
                <SliderCard {...item} />
              </div>
            ))}
          </div>
          <div className='actions flex justify-end gap-4'>
            <button
              onClick={() => emblaApi?.scrollPrev()}
              className={`flex size-[42px] cursor-pointer items-center justify-center rounded-full border`}
            >
              <svg
                className='h-[14px] w-auto md:h-[18px]'
                width='11'
                height='17'
                viewBox='0 0 11 17'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M10.3005 0.438849C10.4417 0.579822 10.5538 0.747272 10.6303 0.931612C10.7067 1.11595 10.7461 1.31356 10.7461 1.51313C10.7461 1.71271 10.7067 1.91032 10.6303 2.09466C10.5538 2.279 10.4417 2.44645 10.3005 2.58742L4.38808 8.4998L10.3005 14.4122C10.5854 14.6971 10.7454 15.0835 10.7454 15.4865C10.7454 15.8894 10.5854 16.2758 10.3005 16.5608C10.0155 16.8457 9.62911 17.0057 9.22618 17.0057C8.82324 17.0057 8.43681 16.8457 8.15189 16.5608L1.15761 9.56647C1.01634 9.4255 0.90427 9.25805 0.827804 9.07371C0.751336 8.88937 0.711978 8.69176 0.711978 8.49218C0.711978 8.29261 0.751336 8.095 0.827804 7.91066C0.90427 7.72632 1.01634 7.55887 1.15761 7.4179L8.15189 0.42361C8.73094 -0.155437 9.70618 -0.155437 10.3005 0.438849Z'
                  fill='currentColor'
                />
              </svg>
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              className={`flex size-[42px] cursor-pointer items-center justify-center border`}
            >
              <svg
                className='h-[14px] w-auto md:h-[18px]'
                width='11'
                height='17'
                viewBox='0 0 11 17'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M1.10188 0.438849C0.960617 0.579822 0.848544 0.747272 0.772077 0.931612C0.69561 1.11595 0.65625 1.31356 0.65625 1.51313C0.65625 1.71271 0.69561 1.91032 0.772077 2.09466C0.848544 2.279 0.960617 2.44645 1.10188 2.58742L7.01426 8.4998L1.10188 14.4122C0.816961 14.6971 0.656895 15.0835 0.656895 15.4865C0.656895 15.8894 0.816961 16.2758 1.10188 16.5608C1.3868 16.8457 1.77323 17.0057 2.17617 17.0057C2.5791 17.0057 2.96553 16.8457 3.25045 16.5608L10.2447 9.56647C10.386 9.4255 10.4981 9.25805 10.5745 9.07371C10.651 8.88937 10.6904 8.69176 10.6904 8.49218C10.6904 8.29261 10.651 8.095 10.5745 7.91066C10.4981 7.72632 10.386 7.55887 10.2447 7.4179L3.25045 0.42361C2.6714 -0.155437 1.69617 -0.155437 1.10188 0.438849Z'
                  fill='currentColor'
                />
              </svg>
            </button>
          </div> */}
      </div>
    </div>
  );
}
