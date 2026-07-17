import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import AboutStory from "@/components/AboutStory";
import MissionVision from "@/components/MissionVision";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutStats from "@/components/AboutStats";
import FounderSection from "@/components/FounderSection";
import AboutCTA from "@/components/AboutCTA";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 via-pink-600 to-purple-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-6xl font-extrabold">
            About AMORIA
          </h1>

          <p className="mt-6 text-xl max-w-3xl mx-auto leading-9 text-purple-100">
            We create handcrafted resin art that transforms everyday
            spaces into timeless memories. Every piece is carefully
            designed with creativity, passion, and premium materials.
          </p>

          <Link
            href="/products"
            className="inline-block mt-10 bg-white text-purple-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
          >
            Explore Collection
          </Link>

        </div>
      </section>

      {/* Our Story */}
      <AboutStory />

      <MissionVision />

      <WhyChooseUs />

      <FounderSection />

      <AboutCTA />

      <Footer />
    </>
  );
}