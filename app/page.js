import City from "@/components/Breaker/City";
import Ruller from "@/components/Breaker/Ruller";
import About from "@/components/Home/About/About";
import Contact from "@/components/Home/Contact/Contact";
import Hero from "@/components/Home/Hero/Hero";
import Projects from "@/components/Home/Projects/Projects";
import Services from "@/components/Home/Services/Services";
import Loader from "@/components/loader/Loader";


export default async function Home() {


  return (
    <>
      <Hero />
      <About />
      <Services />
      <City />
      <Projects />
      <Ruller />
      <Contact />
    </>
  );
}
