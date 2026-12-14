import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Teams from "@/components/sections/Teams";
import Causes from "@/components/sections/Causes";
import Legacy from "@/components/sections/Legacy";
import Gallery from "@/components/sections/Gallery";
import Partners from "@/components/sections/Partners";
import Register from "@/components/sections/Register";
import FinalCta from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Teams />
        {/*<Causes />*/}
        <Legacy />
        <Gallery />
        <Partners />
        {/*<Register />*/}
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
