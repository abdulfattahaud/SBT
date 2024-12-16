import About from "../components/home/about/About";
import Main from "../components/home/Main";
import Links from "../components/home/Links";
import Dev from "../components/home/Dev";
import Join from "../components/home/Join";
import Minds from "../components/home/Minds";
import Testimonials from "../components/home/Testimonials";
import Footer from "../components/layout/Footer";
import SubmitModal from "../components/home/modals/SubmitModal";
import TalkModal from "../components/home/modals/TalkModal";

export default function Home() {
  return (
    <div className='main relative overflow-x-hidden'>
      <Main />
      <About />
      <Links />
      <Dev />
      <Join />
      <Minds />
      <Testimonials />
      <SubmitModal />
      <TalkModal />
      <Footer />
    </div>
  );
}
