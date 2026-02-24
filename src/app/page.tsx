import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import ExperienceSection from "@/components/ExperienceSection";
import TheBeesSection from "@/components/TheBeesSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import SubscriptionSection from "@/components/SubscriptionSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import OrderFormSection from "@/components/OrderFormSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <ExperienceSection />
      <TheBeesSection />
      <SustainabilitySection />
      <SubscriptionSection />
      <GallerySection />
      <ReviewsSection />
      <OrderFormSection />
      <FooterSection />
    </main>
  );
}
