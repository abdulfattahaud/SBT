"use client";
import { fadeIn } from "@/src/lib/animations";
import Image from "next/image";
import { useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/src/components/ui/carousel";

const testimonials = [
  {
    img: {
      src: "/testimonials/01.png",
      alt: "",
    },
    des: "Step by Tech’s team brought our vision for Vidnik to life with exceptional creativity and precision. Their attention to detail and commitment to delivering a seamless user experience were unparalleled. They truly went above and beyond to make our app a success.",
    name: "Nabeel Iqbal,Vidnik Product Manager.",
  },
  {
    img: {
      src: "/testimonials/2.png",
      alt: "",
    },
    des: "Step by Tech exceeded our expectations! Their team delivered a sleek, user-friendly website that has transformed our online presence. Their professionalism and creativity made the entire process seamless",
    name: "Sarah L., Mark Media Marketing Manager",
  },
  {
    img: {
      src: "/testimonials/2.png",
      alt: "",
    },
    des: "Step by Tech exceeded our expectations! Their team delivered a sleek, user-friendly website that has transformed our online presence. Their professionalism and creativity made the entire process seamless",
    name: "Sarah L., Mark Media Marketing Manager",
  },
];

export default function Testimonials() {
  useEffect(() => {
    fadeIn([".testimonial-header h1"], ".testimonial-header", "words");
  }, []);
  return (
    <div className='mx-[20px] mb-[300px] flex max-w-[1400px] flex-col items-center md:mx-[100px] lg:mx-auto'>
      <header className='testimonial-header mb-[80px]'>
        <h1 className='text-[clamp(4.375rem,3.1869rem+2.4752vw,6.25rem)] leading-[93%]'>Testimonials</h1>
      </header>
      <Carousel className='relative mx-auto w-full'>
        <CarouselContent className=''>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className='pl-[clamp(6rem,8.6667rem+-5.5556vw,2rem)]'>
              <div className='relative z-[1] mx-auto grid h-[420px] max-w-[80%] grid-cols-4 items-center gap-[64px] rounded-[60px] bg-[#6C2CC00D] pr-[46px]'>
                <svg
                  className='absolute left-[200px] top-[50px] z-[-1]'
                  width='185'
                  height='148'
                  viewBox='0 0 185 148'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <g clipPath='url(#clip0_63_432)'>
                    <path
                      d='M0.499977 147.162L0.499982 122.041C10.5501 119.424 18.191 115.76 23.4225 111.05C28.7918 106.34 33.0597 100.387 36.2261 93.1902C39.3926 85.8631 40.9759 76.9659 40.9759 66.4986C27.8969 66.4986 18.2598 62.9659 12.0645 55.9004C5.86924 48.835 2.7716 41.3117 2.7716 33.3304C2.7716 24.0406 6.21343 16.1902 13.0971 9.77894C19.9807 3.36772 28.0346 0.162107 37.2587 0.162109C49.0986 0.162111 59.2864 5.06866 67.8221 14.8818C76.4955 24.564 80.8322 37.8444 80.8322 54.7229C80.8322 69.6388 77.4592 83.6388 70.7132 96.7229C63.9672 109.676 54.7432 120.798 43.0409 130.087C31.4764 139.246 17.2961 144.938 0.499977 147.162ZM103.961 147.162V122.041C114.011 119.424 121.721 115.76 127.09 111.05C132.46 106.34 136.727 100.387 139.894 93.1902C143.06 85.8631 144.644 76.9659 144.644 66.4986C131.565 66.4986 121.859 62.9659 115.526 55.9005C109.331 48.835 106.233 41.3117 106.233 33.3304C106.233 24.0407 109.675 16.1902 116.558 9.77896C123.442 3.36773 131.427 0.162125 140.513 0.162127C152.629 0.162129 162.954 5.06868 171.49 14.8818C180.163 24.564 184.5 37.8444 184.5 54.7229C184.5 69.6388 181.058 83.6388 174.175 96.7229C167.429 109.676 158.204 120.798 146.502 130.087C134.938 139.246 120.757 144.938 103.961 147.162Z'
                      fill='white'
                    />
                  </g>
                  <defs>
                    <clipPath id='clip0_63_432'>
                      <rect width='184' height='148' fill='white' transform='translate(0.5)' />
                    </clipPath>
                  </defs>
                </svg>

                <div className='img-wrapper relative size-[clamp(11.25rem,8.75rem+5.2083vw,15rem)] translate-x-[-120px] rounded-[40px] leading-3'>
                  <Image
                    src={testimonial.img.src}
                    alt={testimonial.img.alt}
                    width={240}
                    height={240}
                    className='size-full object-cover object-top'
                  />
                  <div className='play absolute right-[-30px] top-1/2 z-[1] flex size-[57px] translate-y-[-50%] items-center justify-center rounded-full border-8 border-[#FFFFFF99] bg-[#6C2CC0]'>
                    <svg width='17' height='20' viewBox='0 0 17 20' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <path
                        d='M0.0634766 2.9522C0.0634766 1.4126 1.73015 0.450351 3.06348 1.22015L15.8135 8.58137C17.1468 9.35117 17.1468 11.2756 15.8135 12.0454L3.06348 19.4066C1.73015 20.1764 0.0634776 19.2142 0.0634776 17.6746L0.0634766 2.9522Z'
                        fill='white'
                      />
                    </svg>
                  </div>
                </div>
                <div className='col-span-3 flex flex-col gap-16'>
                  <p className='text-[clamp(1rem,0.75rem+0.5208vw,1.375rem)] leading-[145%] text-[#292D34]'>
                    {testimonial.des}
                  </p>
                  <p className='text-[clamp(1.25rem,1.25rem+0vw,1.25rem)] font-bold leading-[140%] text-[#292D34]'>
                    {testimonial.name}
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className='absolute bottom-[20px] right-[190px] mt-[72px] flex items-center justify-center gap-4'>
          <CarouselPrevious className='static size-[60px] translate-x-0 translate-y-0 border-4 border-[#DAC8FF] bg-[#000000] text-white sm:border-8 [&_svg]:size-4' />
          <CarouselNext className='static size-[60px] translate-x-0 translate-y-0 border-4 border-[#DAC8FF] bg-[#000000] text-white sm:border-8 [&_svg]:size-4' />
        </div>
      </Carousel>
    </div>
  );
}
