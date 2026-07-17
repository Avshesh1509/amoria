import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";

export default function GalleryPage() {
  return (
    <>
      <Navbar />

      <section className="bg-gradient-to-r from-purple-700 via-pink-600 to-purple-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-extrabold">
            Our Gallery
          </h1>

          <p className="mt-6 text-xl text-purple-100 max-w-3xl mx-auto leading-9">
            Explore our handcrafted resin creations.
          </p>
        </div>
      </section>

      <GalleryGrid />

      <Footer />
    </>
  );
}