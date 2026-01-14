import Hero from "@/components/home/Hero";
import AlumniSection from "@/components/home/Alumanai";
import ScholarshipSection from "@/components/home/ScholarshipSection";
import RankingSection from "@/components/home/RankingSection";
import SpacesSection from "@/components/home/SpacesSection";
import IMSIntroSection from "@/components/home/IMSIntroSection";
import WhyChooseIMS from "@/components/home/WhyChooseIMS";
export default function Home() {
  return (
    <>
      <Hero />
      <AlumniSection/>
      <ScholarshipSection/>
      <RankingSection/>
      <SpacesSection/>
      <IMSIntroSection/>
      <WhyChooseIMS/>
    </>
  );
}
