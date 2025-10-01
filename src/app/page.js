import AboutHero from "@/components/home/HeroAbout";
import Hero from "../components/home/Hero"; 
import TestimonialHero from "@/components/home/TestimonialHero";
import Books from "@/components/home/Books";
import ChainLayout from "@/components/home/Others/ChainLayout";
import SignatureAnimation from "@/components/home/Others/SignatureAnimation";
import Stats from "@/components/home/Stats";
import AboutHeroContent from "@/components/home/AboutHeroContent";
import Gallery from "@/components/home/Gallery";
import HeroAbout from "@/components/home/HeroAbout";



export default function Home() {
  return (
    
      <main className="bg-tertiary pt-28">
        <Hero/>
        <HeroAbout/>
        {/* <AboutHeroContent/> */}
        <ChainLayout />
        <Gallery/>
        <SignatureAnimation/>
        <Stats/>
        <Books/>
        <TestimonialHero/>
        
        
      </main>
     
   
  );
}

