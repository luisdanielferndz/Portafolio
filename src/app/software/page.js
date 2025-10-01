import DevMindset from "@/components/software/DevMindset";
import ServicesSoftw from "@/components/software/ServicesSoftw";
import SoftwEstruct from "@/components/software/SoftwEstruct";
import SoftwareAbout from "@/components/software/SoftwareAbout";
import SoftwareDev from "@/components/software/SoftwareDev";
import SoftwareHome from "@/components/software/SoftwareHome";
import SoftwarePrjct from "@/components/software/SoftwarePrjct";


export default function Software() {
    return (
      
        <main className="bg-tertiary pt-28">
          <SoftwareHome/>
          <SoftwareAbout/>
          <ServicesSoftw/>
          <SoftwarePrjct/>
          <SoftwareDev/>
          <SoftwEstruct/>
        </main>
       
     
    );
  }
  
  