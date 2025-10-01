import AboutEntrepeurt from "@/components/about/AboutEntrepeurt";
import AboutGalleryData from "@/components/about/AboutGalleryData";
import AboutHome from "@/components/about/AboutHome";
import AboutMe from "@/components/about/AboutMe";
import AboutMeLife from "@/components/about/AboutMeLife";
import AboutMeSkill from "@/components/about/AboutMeSkill";
import AboutMeUniv from "@/components/about/AboutMeUniv";
import AboutVision from "@/components/about/AboutVision";

export default function Aboute() {
    return (
      
        <main className="bg-tertiary pt-28">
          <AboutHome/>
          <AboutMe/>
          <AboutMeUniv/>
          <AboutMeLife/>
          <AboutGalleryData/>
          <AboutEntrepeurt/>
          <AboutMeSkill/>
          <AboutVision/>
          {/*  */}
        </main>
       
     
    );
  }
  
  