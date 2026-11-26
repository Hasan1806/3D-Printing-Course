import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { Hero } from "@/components/sections/Hero";
import { PrintingExperience } from "@/components/sections/PrintingExperience/PrintingExperience";
import { TechnicalMarquee } from "@/components/sections/TechnicalMarquee";
import { Opportunity } from "@/components/sections/Opportunity";
import { Manufacturing } from "@/components/sections/Manufacturing";
import { BusinessProof } from "@/components/sections/BusinessProof";
import { ProductGallery } from "@/components/sections/ProductGallery";
import { Machines } from "@/components/sections/Machines";
import { Materials } from "@/components/sections/Materials";
import { BusinessModels } from "@/components/sections/BusinessModels";
import { Curriculum } from "@/components/sections/Curriculum";
import { Audience } from "@/components/sections/Audience";
import { Founder } from "@/components/sections/Founder";
import { WorkshopDetails } from "@/components/sections/WorkshopDetails";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { workshopConfig } from "@/config/workshop";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${workshopConfig.brand.primary} — ${workshopConfig.brand.productName}`,
    description: workshopConfig.hero.description,
    provider: {
      "@type": "Organization",
      name: `${workshopConfig.brand.associatedBusiness} · ${workshopConfig.brand.supporting}`,
      url: workshopConfig.brand.siteUrl,
    },
  };

  return (
    <>
      <SmoothScroll />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <PrintingExperience />
        <TechnicalMarquee />
        <Opportunity />
        <Manufacturing />
        <BusinessProof />
        <ProductGallery />
        <Machines />
        <Materials />
        <BusinessModels />
        <Curriculum />
        <Audience />
        <Founder />
        <WorkshopDetails />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <MobileStickyCTA />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
