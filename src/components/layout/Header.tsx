import Image from "next/image";

export default function Header() {
  return (
    <header className="flex items-center justify-between">
      <Image
        src={"/logo.png"}
        alt="Step By Tech Logo"
        width={140}
        height={140}
        className="size-[8.75rem]"
      />
      <nav className="bg-[#FFFFFF12] rounded-full px-9 ">
        <ul className="flex items-center gap-4 text-base *:py-[1.125rem] *:px-8 *:cursor-pointer font-semibold">
          <li>Home</li>
          <li>About Us</li>
          <li>Services</li>
          <li>Work</li>
        </ul>
      </nav>
      <div className="flex gap-4">
        <button className="bg-[#F1F1F1] py-3 px-6 flex text-base rounded-[30px] text-black items-center gap-3.5">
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
