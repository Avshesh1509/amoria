import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import FeaturedProducts from "@/components/FeaturedProducts";
import StatsSection from "@/components/StatsSection";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import HomeReviews from "@/components/HomeReviews";
import FeaturedCollections from "@/components/FeaturedCollections";
import Brands from "@/components/Brands";

export default function Home() {
  return (
    <>
      <Navbar />

      <HeroSlider />
      <FeaturedCollections />

      <Brands />

      
      <FeaturedProducts />

      <StatsSection />

      <Products />

      <HomeReviews />

      <Newsletter />

      <Footer />
    </>
  );
}