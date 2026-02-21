import HeroSection from "@/components/home/HeroSection";
import EducationalBanner from "@/components/home/EducationalBanner";
import TruthSection from "@/components/home/TruthSection";
import NatureSection from "@/components/home/NatureSection";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import BestSellers from "@/components/home/BestSellers";

export default function Home() {
  return (
    <>
      <HeroSection />
      <EducationalBanner />
      <TruthSection />
      <NatureSection />
      <FeaturedCollections />
      <BestSellers />
    </>
  );
}
