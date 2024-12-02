"use client";
import { FC, useEffect, useState } from "react";
import Loading from "../components/layout/Loading";
interface RootProps {
  children: React.ReactNode;
}
const Root: FC<RootProps> = ({ children }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    const loadFonts = async () => {
      const font1 = document.fonts.load('16px "Paytone One"');
      const font2 = document.fonts.load('16px "Inter"');
      // Add more fonts as need ed

      await Promise.all([font1, font2]);
      setFontsLoaded(true);
    };

    loadFonts();
  }, []);
  if (!fontsLoaded) {
    return (
      <div className="grid grid-cols-4 *:bg-black *:border *:border-[#FFFFFF54] h-screen fixed top-0 left-0 w-full">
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
      {children}
    </div>
  );
};

export default Root;
