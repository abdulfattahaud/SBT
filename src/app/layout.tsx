import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Root from "./root";

const plusJakarta = localFont({
  src: [
    {
      path: "../fonts/Plus_Jakarta_Sans/PlusJakartaSans-ExtraLight.ttf",
      style: "normal",
      weight: "200",
    },
    {
      path: "../fonts/Plus_Jakarta_Sans/PlusJakartaSans-Light.ttf",
      style: "normal",
      weight: "300",
    },
    {
      path: "../fonts/Plus_Jakarta_Sans/PlusJakartaSans-Regular.ttf",
      style: "normal",
      weight: "400",
    },
    {
      path: "../fonts/Plus_Jakarta_Sans/PlusJakartaSans-Medium.ttf",
      style: "normal",
      weight: "500",
    },
    {
      path: "../fonts/Plus_Jakarta_Sans/PlusJakartaSans-SemiBold.ttf",
      style: "normal",
      weight: "600",
    },
    {
      path: "../fonts/Plus_Jakarta_Sans/PlusJakartaSans-Bold.ttf",
      style: "normal",
      weight: "700",
    },
    {
      path: "../fonts/Plus_Jakarta_Sans/PlusJakartaSans-ExtraBold.ttf",
      style: "normal",
      weight: "800",
    },
  ],
  weight: "200 800",
  preload: true,
});

export const metadata: Metadata = {
  title: "Step By Tech",
  description: "Where Innovation Meets Execution",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <head>
        <link rel='icon' href='/favicon.ico' sizes='any' />
      </head>
      <body className={`${plusJakarta.className} antialiased`}>
        <Root>{children}</Root>
      </body>
    </html>
  );
}
