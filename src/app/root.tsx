"use client";
import ReactLenis from "lenis/react";
import { FC, useEffect, useRef, useState } from "react";
import Loading from "../components/layout/Loading";
import { LocomotiveScrollProvider } from "react-locomotive-scroll";

interface RootProps {
  children: React.ReactNode;
}
const Root: FC<RootProps> = ({ children }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const contRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadFonts = async () => {
      const font1 = document.fonts.load('16px "plusJakarta"');
      await Promise.all([font1]);
      setFontsLoaded(true);
    };

    loadFonts();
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
      {/* <ReactLenis
        root
        options={{
          duration: 0.8,
          easing: (i) => 1 - Math.pow(1 - i, 4),
        }}
      > */}
      {/* <LocomotiveScrollProvider
        containerRef={contRef}
        options={{
          smooth: false,
        }}
      > */}
      <div ref={contRef}>
        <Loading />
        {children}
      </div>
      {/* </LocomotiveScrollProvider> */}
      {/* </ReactLenis> */}
    </div>
  );
};

export default Root;
