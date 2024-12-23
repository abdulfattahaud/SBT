import Image from "next/image";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Company() {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.to(".curve-line-1", {
      clipPath: "polygon(94% 0%, 100% 0%, 100% 33%, 94% 33%)",
      ease: "none",
    })
      .to(".curve-line-1", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 33%, 0% 33%)",
        ease: "none",
      })
      .to(".curve-line-1", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "none",
      });
    ScrollTrigger.create({
      trigger: ".curve-line-1",
      start: "top 60%",
      end: "bottom 60%",
      markers: false,
      scrub: true,
      once: true,
      animation: tl,
    });
  }, []);
  return (
    <div
      //  className="mx-[50px] md:p-[80px] p-[40px] lg:p-[120px] md:mx-[100px] lg:mx-[260px]"
      id='services'
      className='company relative mx-auto mb-[50px] max-w-[1440px] xl:max-w-[80%]'
    >
      <div className='relative mb-[150px] overflow-hidden p-0 pb-[20px] sm:p-[40px] md:p-[80px] md:pb-[30px] lg:p-[120px] lg:pb-[50px]'>
        <div
          className='gradient-box absolute left-[-440px] top-[clamp(9.375rem,1.4583rem+16.4931vw,21.25rem)] z-[-1] hidden h-[280px] w-[640px] bg-[#504CFF99] blur-[80px] filter sm:block'
          style={{
            transform: "translate3d(0px, 0px, 0px)",
          }}
        ></div>
        <div
          className='gradient-box absolute bottom-0 right-0 z-[-1] hidden h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter sm:block'
          style={{
            transform: "translate3d(0px, 0px, 0px)",
          }}
        ></div>
        <div
          className='gradient-box absolute bottom-[600px] right-0 z-[-1] hidden h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter sm:block'
          style={{
            transform: "translate3d(0px, 0px, 0px)",
          }}
        ></div>
        <div className='header-1 mb-[100px] flex flex-col gap-4 px-[30px] sm:mb-[150px] sm:gap-8 sm:px-0'>
          <h3 className='text-[clamp(1.5rem,0.9036rem+2.5445vw,2.125rem)] font-semibold leading-[110%] sm:text-[clamp(2.125rem,0.7083rem+2.9514vw,4.25rem)] sm:font-normal xl:text-[3rem]'>
            Company that empower your
            <br className='hidden sm:block' /> business to thrive in the future.
          </h3>
          <p className='text-[20px] leading-[22px] sm:max-w-[27.5rem] sm:text-base sm:leading-[175%]'>
            We specialize in IT solutions like Web Design, UI/UX Design, Branding, and App Development
          </p>
        </div>
        <div
          className='curve-line-1 absolute left-[10px] top-[clamp(0rem,-6.6667rem+13.8889vw,10rem)] flex w-[calc(100%-20px)] flex-col sm:left-[20px] sm:w-[calc(100%-40px)] md:left-[40px] md:w-[calc(100%-80px)] lg:left-[80px] lg:w-[calc(100%-120px)]'
          style={{
            clipPath: "polygon(100% 0, 100% 0, 100% 0, 100% 0)",
          }}
        >
          <div className='curve-line bottom-0 right-[-46px] ml-auto h-[264px] w-[62px] rounded-r-[48px] border-4 border-[#854CFF] border-l-transparent md:right-[-52px] xxl:h-[clamp(300px,14.6711rem+5.2632vw,450px)]'></div>
          <div className='line relative ml-[60px] mt-[-4px] h-[4px] w-[calc(100%-120px)] bg-[#854CFF] md:ml-[40px] md:w-[calc(100%-80px)] lg:ml-[56px] lg:w-[calc(100%-114px)]'></div>
          <div className='curve-line left-[-55px] top-0 mt-[-4px] h-[34.375rem] w-[62px] rounded-l-[48px] border-4 border-[#854CFF] border-r-transparent md:left-[-52px]'></div>
        </div>
        <div className='header-2 mb-[85px] mt-[150px] flex flex-col gap-4 px-[30px] sm:mb-[140px] sm:mt-0 sm:gap-8 sm:px-0'>
          <h3 className='text-[clamp(1.5rem,0.9036rem+2.5445vw,2.125rem)] font-semibold leading-[110%] sm:text-[clamp(2.125rem,0.7083rem+2.9514vw,4.25rem)] sm:font-normal xl:text-[3rem]'>
            Let’s work together
          </h3>
          <p className='text-[20px] leading-[22px] sm:max-w-[27.5rem] sm:text-base sm:leading-[175%]'>
            We help you build a modern, user-friendly website/Apps with a clean and elegant design.
          </p>
        </div>
        <div className='grid grid-cols-7 grid-rows-2 gap-6 px-[18px] sm:px-0'>
          <div className='col-box relative col-span-7 overflow-hidden rounded-[1.5rem] bg-[#504CFF] px-[2rem] py-[2.5rem] text-white sm:col-span-4'>
            <div className='flex flex-col'>
              <Image src='/globe.svg' alt='Globe icon' width={60} height={60} className='mb-[24px] size-[3.75rem]' />
              <div className='text-wrapper flex flex-col gap-4'>
                <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>Website Dev</h4>
                <p className='text-base leading-[150%]'>
                  Designing responsive, user-friendly
                  <br className='hidden md:block' /> websites that elevate your brand
                  <br className='hidden md:block' /> and deliver impactful online
                  <br className='hidden md:block' /> experiences.
                </p>
              </div>
            </div>
            <Image
              src='/website-dev.svg'
              alt='Website Dev'
              width={460}
              height={340}
              className='pointer-events-none absolute bottom-[-1.5rem] right-[-8.125rem] hidden h-[21.25rem] w-[28.75rem] select-none sm:block xl:bottom-[-7.5rem]'
            />
          </div>
          <div className='col-box relative col-span-7 overflow-hidden rounded-[1.5rem] bg-[#151515] px-[2rem] py-[2.5rem] text-white sm:col-span-3'>
            <div className='relative z-[2] flex flex-col'>
              <Image src='/pen.svg' alt='Pen' width={60} height={60} className='mb-[24px] size-[3.75rem]' />
              <div className='text-wrapper flex flex-col gap-4'>
                <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>AI & Blockchain</h4>
                <p className='text-base leading-[150%]'>
                  Harnessing the power of AI and
                  <br className='hidden md:block' /> Blockchain to drive innovation and
                  <br className='hidden md:block' /> build secure, intelligent solutions.
                </p>
              </div>
            </div>
            <Image
              src='/ui-ux-design.svg'
              alt='ui-ux-design'
              width={220}
              height={380}
              className='pointer-events-none absolute bottom-[-70px] right-[-40px] z-[2] hidden h-[23.75rem] w-[13.75rem] select-none sm:block xl:top-0'
            />
            <div
              className='gradient-box absolute bottom-[-84px] right-[-364px] z-[1] h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter'
              style={{
                transform: "translate3d(0px, 0px, 0px)",
              }}
            ></div>
          </div>
          <div className='col-box relative col-span-7 overflow-hidden rounded-[1.5rem] bg-[#151515] px-[2rem] py-[2.5rem] text-white sm:col-span-3'>
            <div className='relative z-[2] flex flex-col'>
              <Image src='/sale.svg' alt='Sale' width={60} height={60} className='mb-[24px] size-[3.75rem]' />
              <div className='text-wrapper flex flex-col gap-4'>
                <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>Game Dev</h4>
                <p className='text-base leading-[150%]'>
                  Creating immersive and engaging
                  <br className='hidden md:block' /> games with cutting-edge
                  <br className='hidden md:block' /> technology for an unforgettable
                  <br className='hidden md:block' /> player experience.
                </p>
              </div>
            </div>
            <Image
              src='/sale-ticket.svg'
              alt='sale-ticket'
              width={490}
              height={490}
              className='pointer-events-none absolute bottom-[-150px] right-[-150px] z-[2] hidden h-[30.625rem] w-[30.625rem] select-none sm:block xl:bottom-[-14rem] xl:right-[-10rem]'
            />
            <div
              className='gradient-box absolute bottom-[-230px] left-[-210px] z-[1] h-[280px] w-[640px] bg-[#854CFF99] blur-[80px] filter'
              style={{
                transform: "translate3d(0px, 0px, 0px)",
              }}
            ></div>
          </div>
          <div className='col-box relative col-span-7 overflow-hidden rounded-[1.5rem] bg-[#854CFF] px-[2rem] py-[2.5rem] text-white sm:col-span-4'>
            <div className='flex flex-col'>
              <Image src='/shope.svg' alt='Shope icon' width={60} height={60} className='mb-[24px] size-[3.75rem]' />
              <div className='text-wrapper flex flex-col gap-4'>
                <h4 className='text-[clamp(1.625rem,1.375rem+0.5208vw,2rem)] leading-[125%]'>Mobile Dev</h4>
                <p className='text-base leading-[150%]'>
                  Building seamless, high-performance
                  <br className='hidden md:block' /> mobile apps tailored to meet your
                  <br className='hidden md:block' /> business needs and delight your users.
                </p>
              </div>
            </div>
            <Image
              src='/game-dev.svg'
              alt='Game Dev'
              width={200}
              height={300}
              className='pointer-events-none absolute right-0 top-[1.25rem] hidden h-[300px] w-[200px] select-none sm:block xl:h-[18.75rem] xl:w-[12.5rem]'
            />
          </div>
        </div>
      </div>
      <p className='bottom-text mx-[clamp(1.25rem,-10.4167rem+24.3056vw,18.75rem)] text-[clamp(1.25rem,1rem+0.5208vw,1.625rem)] leading-[138%]'>
        At Step by Tech, we fuse creativity with technology to craft innovative solutions. Our expert team is committed
        to turning ideas into impactful products that drive meaningful success.
      </p>
      <div
        className='curve-line-2 absolute bottom-[-420px] left-[10px] flex w-[calc(100%-20px)] flex-col sm:bottom-[-640px] sm:left-[20px] sm:w-[calc(100%-40px)] md:left-[40px] md:w-[calc(100%-80px)] lg:left-[80px] lg:w-[calc(100%-120px)]'
        style={{
          clipPath: "polygon(94% 0%, 100% 0%, 100% 0%, 94% 0%)",
        }}
      >
        <div className='curve-line bottom-0 right-[-46px] ml-auto h-[144px] w-[14px] rounded-br-[48px] border-4 border-[#854CFF] border-l-transparent border-t-transparent sm:w-[62px] md:right-[-52px]'></div>
        <div className='line relative ml-[10px] mt-[-4px] h-[4px] w-[calc(100%-20px)] bg-[#854CFF] sm:ml-[60px] sm:w-[calc(100%-120px)] md:ml-[40px] md:w-[calc(100%-80px)] lg:ml-[56px] lg:w-[calc(100%-114px)]'></div>
        <div className='curve-line left-[-55px] top-0 mt-[-4px] h-[350px] w-[14px] rounded-l-[48px] border-4 border-[#854CFF] border-r-transparent sm:h-[550px] sm:w-[62px] md:left-[-52px]'></div>
      </div>
    </div>
  );
}
