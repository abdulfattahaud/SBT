"use client";
import Image from "next/image";

import useEmblaCarousel from "embla-carousel-react";

interface SliderItem {
  title: string;
  des: string;
  index: string;
  image: { src: string; alt: string };
}

const sliderData: SliderItem[] = [
  {
    title: "GRAPHIC DESIGN",
    des: "IDEATION / WEBDESIGN / PRODUCT",
    image: {
      src: "/slider-01.png",
      alt: "slider-01",
    },
    index: "01",
  },
  {
    title: "3D - MADE",
    des: "IDEATION / WEBDESIGN",
    image: {
      src: "/slider-02.png",
      alt: "slider-02",
    },
    index: "02",
  },
  {
    title: "GRAPHIC DESIGN",
    des: "IDEATION / WEBDESIGN / PRODUCT",
    image: {
      src: "/slider-01.png",
      alt: "slider-01",
    },
    index: "01",
  },
  {
    title: "3D - MADE",
    des: "IDEATION / WEBDESIGN",
    image: {
      src: "/slider-02.png",
      alt: "slider-02",
    },
    index: "02",
  },
];

const SliderCard = ({ title, index, des, image }: SliderItem) => {
  return (
    <div className='embla__slide flex h-auto w-full basis-[calc(50%-clamp(1.25rem,0.4167rem+1.7361vw,2.5rem))] flex-col gap-[32px] rounded-[56px] bg-[#DAC8FF8F] pb-[48px] even:mt-[50px] even:bg-[#FECDFF52] sm:p-[clamp(1.5rem,0.8333rem+1.3889vw,2.5rem)]'>
      <header className='flex items-center justify-between'>
        <h4 className='text-[clamp(2.5rem,1.8333rem+1.3889vw,3.5rem)] font-black leading-[128%]'>{index}</h4>
        <div className='flex h-[clamp(2.625rem,1.375rem+2.6042vw,4.5rem)] w-[clamp(3.625rem,2.375rem+2.6042vw,5.5rem)] items-center justify-center rounded-[50px] bg-white'>
          <svg
            className='size-[clamp(0.75rem,0.5833rem+0.3472vw,1rem)]'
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
        </div>
      </header>
      <div className='flex flex-col gap-2'>
        <h3 className='text-[clamp(1.25rem,1.0833rem+0.3472vw,1.5rem)] font-bold uppercase leading-[133%]'>{title}</h3>
        <p className='text-[clamp(1rem,0.8333rem+0.3472vw,1.25rem)] font-normal uppercase leading-[140%]'>{des}</p>
      </div>
      <Image
        src={image.src}
        width={520}
        height={390}
        alt={image.alt}
        className='h-[390px] w-full rounded-[32px] object-cover'
      />
    </div>
  );
};

export default function ProjectsSlider() {
  const [emblaRef] = useEmblaCarousel();

  return (
    <div className='relative mx-auto max-w-[1440px]'>
      <div className='relative mb-[150px] overflow-hidden p-[60px_40px_20px] pt-[60px] md:p-[120px_80px_30px] lg:p-[180px_120px_50px]'>
        <Image
          src='/grade.png'
          alt='grade'
          width={1400}
          height={1400}
          className='absolute left-0 top-0 z-[-1] h-full w-full object-contain'
        />
        <div className='line relative z-0 mb-[250px] h-[4px] w-full bg-[#854CFF]'>
          <div className='curve-line absolute bottom-0 right-[-46px] h-[264px] w-[62px] rounded-br-[48px] border-4 border-[#854CFF] border-l-transparent md:right-[-52px]'></div>
          <div className='curve-line absolute left-[clamp(-2.25rem,-1.4583rem+-1.6493vw,-3.4375rem)] top-0 h-[550px] w-[54px] rounded-l-[48px] border-4 border-[#854CFF] border-r-transparent md:left-[-52px]'></div>
        </div>
        <div className='embla' ref={emblaRef}>
          <div className='embla__container slider-wrapper relative z-[1] mb-[300px] flex w-full items-start gap-[clamp(2.5rem,0.8333rem+3.4722vw,5rem)] overflow-hidden'>
            {sliderData.map((item, index) => (
              <SliderCard key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
