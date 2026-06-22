import { BackgroundEffects } from "@/components/background-effects";
import { CategoryGrid } from "@/components/category-grid";
import { FAQ } from "@/components/faq";
import { FeaturedProducts } from "@/components/featured-products";
import { FloatingAction } from "@/components/floating-action";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Newsletter } from "@/components/newsletter";
import { PremiumBanner } from "@/components/premium-banner";
import { ProductFeatures } from "@/components/product-features";
import { Statistics } from "@/components/statistics";
import { Testimonials } from "@/components/testimonials";
import { WhyChooseUs } from "@/components/why-choose-us";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <BackgroundEffects />
      <Navbar />
      <Hero />
      <Statistics />
      <FeaturedProducts />
      <CategoryGrid />
      <WhyChooseUs />
      <ProductFeatures />
      <Testimonials />
      <PremiumBanner />
      <FAQ />
      <Newsletter />
      <Footer />
      <FloatingAction />
    </main>
  );
}
