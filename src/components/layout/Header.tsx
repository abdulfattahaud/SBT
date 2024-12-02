import Image from "next/image";

export default function Header() {
  return (
    <header className="grid relative z-[1] items-center justify-between grid-cols-[max-content_max-content] md:grid-cols-[max-content_auto_270px] lg:grid-cols-[270px_auto_270px]">
      <Image
        src={"/logo.png"}
        alt="Step By Tech Logo"
        width={140}
        height={140}
        className="size-[5rem] md:size-[clamp(6.25rem,4.6658rem+3.3003vw,8.75rem)]"
      />
      <nav className="bg-[#FFFFFF12] md:block hidden rounded-full px-[clamp(1rem,0.2079rem+1.6502vw,2.25rem)]">
        <ul className="flex items-center gap-4 text-base *:py-[1.125rem] *:px-[clamp(1rem,0.3663rem+1.3201vw,2rem)] *:cursor-pointer font-semibold">
          <li>Home</li>
          <li>About Us</li>
          <li>Services</li>
          <li>Work</li>
        </ul>
      </nav>
      <div className="flex gap-4">
        <button className="bg-[#F1F1F1] !hidden md:!flex text-black sbt-but">
          <svg
            className="size-[1.125rem]"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.73682 9H13.2631"
              stroke="black"
              strokeWidth="1.06579"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 13.2631V4.73682"
              stroke="black"
              strokeWidth="1.06579"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Become a Client</span>
        </button>
        <button className="size-12 rounded-full bg-[#FFFFFF66] flex items-center justify-center">
          <svg
            width="19"
            height="14"
            viewBox="0 0 19 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="8.18994" width="10" height="2" rx="1" fill="white" />
            <rect
              x="0.189941"
              y="6"
              width="18"
              height="2"
              rx="1"
              fill="white"
            />
            <rect
              x="0.189941"
              y="12"
              width="10"
              height="2"
              rx="1"
              fill="white"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
