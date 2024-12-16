// import { useLenis } from "lenis/react";
import { useEffect } from "react";
import { gsap } from "gsap";

export default function MarqueText() {
  //   let direction = 1; // 1 = forward, -1 = backward scroll
  //   const lenis = useLenis();

  function roll(targets: string, vars: gsap.TweenVars, reverse?: boolean) {
    vars = vars || {};

    const tl = gsap.timeline({
      repeat: -1,
    });
    const element: HTMLElement = document.querySelector(targets) as HTMLElement;
    const prevClone = document.querySelectorAll(".clone");
    if (prevClone.length > 0) return;
    const clone = element.cloneNode(true) as HTMLElement;
    clone.classList.add("clone");
    element.parentNode!.appendChild(clone);

    const positionClone = () => {
      gsap.set(clone, {
        position: "absolute",
        overwrite: false,
        top: element.offsetTop,
        left: element.offsetLeft + (reverse ? -element.offsetWidth : element.offsetWidth),
      });
    };
    positionClone();
    tl.to([element, clone], { xPercent: reverse ? 100 : -100, ...vars }, 0);
    window.addEventListener("resize", () => {
      const time = tl.totalTime();
      tl.totalTime(0);
      positionClone();
      tl.totalTime(time);
    });
    return tl;
  }

  useEffect(() => {
    const roll1 = roll(".text-row .slider-container .dis-wrap", { duration: 18 });
    //     if (!lenis) return;

    //     lenis?.on("scroll", (e: any) => {
    //       if (e.direction !== direction) {
    //         direction *= -1;
    //         gsap.to([roll1], { timeScale: direction, overwrite: true });
    //       }
    //     });
    //     // TypeError: Cannot read properties of undefined (reading '_gsap')
    //     // }, [lenis]);
    //     // Without it it's not working because lenis not defined yet
  }, []);
  return (
    <header className='absolute flex whitespace-nowrap text-[clamp(7.5rem,4.3317rem+6.6007vw,12.5rem)] font-extralight'>
      <div
        // Use framer motion instead of this
        // data-scroll
        // data-scroll-speed='.2'
        // data-scroll-direction='horizontal'
        // data-scroll-position='top'
        className='slider-container relative flex w-full'
      >
        <div className='dis-wrap flex'>
          <h1>Discover the Minds Behind the Innovation </h1>
        </div>
      </div>
    </header>
  );
}
