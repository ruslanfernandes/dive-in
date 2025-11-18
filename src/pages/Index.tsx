import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import ServicesGrid from "../components/ServicesGrid";
import FRPInfoCards from "../components/FRPInfoCards";
import PremiumAccessories from "../components/PremiumAccessories";
import Footer from "../components/Footer";
import GalleryGrid from "../components/GalleryGrid";

import AboutUs from "../components/AboutUs";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Add LocalBusiness JSON-LD structured data
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "DiveIn FRP Swimming Pools",
      description:
        "Premium FRP swimming pool construction, maintenance, and renovation services in Goa, India. Specializing in fiber-reinforced plastic pools with complete aquatic solutions.",
      url: "https://dive-in-one.vercel.app/",
      telephone: "+919876543210",
      email: "info@divein.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Birla",
        addressLocality: "Vasco",
        addressRegion: "Goa",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "15.3938",
        longitude: "73.8136",
      },
      areaServed: {
        "@type": "State",
        name: "Goa",
      },
      priceRange: "₹₹₹",
      openingHours: "Mo-Sa 09:00-18:00",
      sameAs: [],
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);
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
