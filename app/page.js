import About from "@/components/Home/About/About";
import Hero from "@/components/Home/Hero/Hero";
import Note from "@/components/Home/Note/Note";
import Services from "@/components/Home/Services/Services";
import Stats from "@/components/Home/Stats/Stats";
// import City from "@/components/Breaker/City";
// import Ruller from "@/components/Breaker/Ruller";
// import Contact from "@/components/Home/Contact/Contact";
// import Projects from "@/components/Home/Projects/Projects";
// import Loader from "@/components/loader/Loader";

export default async function Home() {

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Stats />
      <Note />

      {/* All these sections are hidden and i'll descripe them for you */}

      {/* 1- this is the component that we use when we make loading new page */}
          {/* <Loader /> */}
      {/* 2- this is an animated section like a backdrop and i was using it to break between sections */}
          {/* <City /> */}
      {/* 3- this is the projects section and for now we dont use it because they didnt provide me with any project */}
          {/* <Projects /> */}
      {/* 4- as city section this is a breaker between sections and it shows animated images */}
          {/* <Ruller /> */}
      {/* 5- i didnt finish this section in styling or fetshing but it contains a form  */}
          {/* <Contact /> */}

    </>
  );
}
