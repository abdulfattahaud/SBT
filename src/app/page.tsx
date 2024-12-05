import About from "../components/home/About";
import Main from "../components/home/Main";
import Links from "../components/home/Links";
import Dev from "../components/home/Dev";

export default function Home() {
  return (
    <div className='overflow-x-hidden'>
      <Main />
      <About />
      <Links />
      <Dev />
    </div>
  );
}
