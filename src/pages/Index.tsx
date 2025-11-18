import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import ServicesGrid from "../components/ServicesGrid";
import FRPInfoCards from "../components/FRPInfoCards";
import PremiumAccessories from "../components/PremiumAccessories";
import Footer from "../components/Footer";
import GalleryGrid from "../components/GalleryGrid";

import AboutUs from "../components/AboutUs";

const Index = () => {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main>
        <Hero />
        <ServicesGrid />
        <FRPInfoCards />
        <PremiumAccessories />

        <GalleryGrid />
        <AboutUs />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
