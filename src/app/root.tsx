"use client";
import { FC, useEffect, useRef, useState } from "react";
import Loading from "../components/layout/Loading";
import LocomotiveScroll from "locomotive-scroll";
import Header from "../components/layout/Header";

interface RootProps {
  children: React.ReactNode;
}
const Root: FC<RootProps> = ({ children }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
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
    });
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
