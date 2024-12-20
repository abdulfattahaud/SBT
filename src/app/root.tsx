"use client";
import { FC, useEffect, useState } from "react";
import Loading from "../components/layout/Loading";
import Header from "../components/layout/Header";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis } from "lenis/react";
import { Toaster } from "../components/ui/toaster";

gsap.registerPlugin(ScrollTrigger);
interface RootProps {
  children: React.ReactNode;
}

const Root: FC<RootProps> = ({ children }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  useEffect(() => {
    const calculateRem = () => {
      if (document.documentElement.clientWidth <= 2000) {
        document.documentElement.style.fontSize = `16px`;
        return;
      }
      const clientWidth = document.documentElement.clientWidth;

      const baseWidth = 1440; // Reference width for scaling
      const baseFontSize = 16; // Base font size for scaling

      const rem = (clientWidth / baseWidth) * baseFontSize;

      document.documentElement.style.fontSize = `${rem}px`;
      return;
    };
    calculateRem();
    window.addEventListener("resize", () => calculateRem());
    const loadFonts = async () => {
      const font1 = document.fonts.load('16px "plusJakarta"');
      await Promise.all([font1]);
      setFontsLoaded(true);
    };

    loadFonts();
    return () => {
      window.removeEventListener("resize", () => calculateRem());
    };
  }, []);

  if (!fontsLoaded) {
    return (
      <div className='fixed left-0 top-0 grid h-screen w-full grid-cols-4 *:border-r-[0.5px] *:border-[#FFFFFF54] *:bg-black'>
        <div className='border-l-[0.5px]'></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    );
  }
  return (
    <ReactLenis
      root
      options={{
        duration: 0.8,
        easing: (i) => 1 - Math.pow(1 - i, 4),
      }}
    >
      <Loading />
      <Header />
      <Toaster />
      {children}
    </ReactLenis>
  );
};

export default Root;
