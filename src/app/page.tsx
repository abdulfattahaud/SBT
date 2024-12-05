import About from "../components/home/About";
import Main from "../components/home/Main";
import Links from "./Links";

export default function Home() {
  return (
    <div className='overflow-x-hidden'>
      <Main />
      <About />
      <Links />
    </div>
  );
}
