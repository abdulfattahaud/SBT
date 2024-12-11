"use client";
import { FC, useEffect, useState } from "react";
import Loading from "../components/layout/Loading";
import LocomotiveScroll from "locomotive-scroll";
import Header from "../components/layout/Header";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStore } from "../lib/store";
gsap.registerPlugin(ScrollTrigger);
interface RootProps {
  children: React.ReactNode;
}
const Root: FC<RootProps> = ({ children }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const { setScroll } = useStore();
  useEffect(() => {
    const loadFonts = async () => {
      const font1 = document.fonts.load('16px "plusJakarta"');
      await Promise.all([font1]);
      setFontsLoaded(true);
    };

    loadFonts();
  }, []);

  useEffect(() => {
    const scroll = new LocomotiveScroll({
      lenisOptions: {
        duration: 0.8,
        easing: (i) => 1 - Math.pow(1 - i, 4),
      },
      // scrollCallback: (instance) => {
      //   ScrollTrigger.update();
      // },
    });
    setScroll(scroll);
    // scroll.on("scroll", () => ScrollTrigger.update());

    // ScrollTrigger.scrollerProxy('[data-scroll-container]', {
    //   scrollTop(value) {
    //     return arguments.length ? scroll.scrollTo(value, 0, 0) : scroll.scroll.instance.scroll.y;
    //   }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    //   getBoundingClientRect() {
    //     return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
    //   },
    //   // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    //   pinType: container.querySelector('[data-scroll-container]').style.transform ? "transform" : "fixed"
    // });

    // ScrollTrigger.defaults({
    //   scroller: document.querySelector('[data-scroll-container]'),
    // });
    console.log(scroll);
  }, []);
  if (!fontsLoaded) {
    return (
      <div className='fixed left-0 top-0 grid h-screen w-full grid-cols-4 *:border *:border-[#FFFFFF54] *:bg-black'>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    );
  }
  return (
    <div>
      <Loading />
      <Header />
      {children}
    </div>
  );
};

export default Root;
