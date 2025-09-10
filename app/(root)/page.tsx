"use client";



import HeroSection from "./components/Hero";
import MiniHero from "./components/MiniHero";
import Showcase from "./components/Showcase"
import Testimonial from "./components/Testimonial";


export default function Home() {


  return (
  <>
   <main>
         <section
    id="home"
      className="min-h-screen bg-gray-100  dark:bg-gray-800 transition-colors duration-500 py-36"
    >
    <HeroSection  />
    </section>
    <Showcase />
    <MiniHero />
    <Testimonial />
   </main>
  </>
  );
}
