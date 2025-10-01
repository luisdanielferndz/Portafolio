import RealEstateInfo from "@/components/sellReal/RealEstateInfo";
import RealEstateServices from "@/components/sellReal/RealEstateServices";
import SellRealEstateHome from "@/components/sellReal/SellRealEstateHome";
import SellRealEstateInfo from "@/components/sellReal/SellRealEstateInfo";
import ServicesSell from "@/components/sellReal/ServicesSell";
import TestimonialSellReal from "@/components/sellReal/TestimonialSellReal";


export default function Sell() {
  return (
    
      <main className="bg-tertiary pt-28">
        <SellRealEstateHome/>
        <SellRealEstateInfo/>
        <ServicesSell/>
        <RealEstateInfo/>
        <RealEstateServices/>
        <TestimonialSellReal/>
        
      </main>
     
   
  );
}

