import Header from "../components/layout/Header";
import About from "../components/home/About";
import Main from "../components/home/Main";
import Links from "../components/home/Links";
import Dev from "../components/home/Dev";
import Join from "../components/home/Join";
import Minds from "../components/home/Minds";
import Clients from "../components/home/Clients";
import Testimonials from "../components/home/Testimonials";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <div data-scroll-container className='main relative overflow-x-hidden'>
      <Header />
      <Main />
      <About />
      <Links />
      <Dev />
      <Join />
      <Minds />
      <Clients />
      <Testimonials />
      <Footer />
    </div>
  );
}
