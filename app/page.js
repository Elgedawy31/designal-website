import About from "@/components/Home/About/About";
import Contact from "@/components/Home/Contact/Contact";
import Hero from "@/components/Home/Hero/Hero";
import Services from "@/components/Home/Services/Services";
import Loader from "@/components/loader/Loader";


export default async function Home() {


  return (
    <>
      <Hero />
      <About />
      <Services />
      {/* <Contact /> */}
    </>
  );
}
