import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Offers from "@/components/sections/Offers";
import Services from "@/components/sections/Services";
import Stats from "@/components/sections/Stats";
import Portfolio from "@/components/sections/Portfolio";
import Founder from "@/components/sections/Founder";
import Testimonials from "@/components/sections/Testimonials";
import Locations from "@/components/sections/Locations";
import FAQ from "@/components/sections/FAQ";
import ContactCTA from "@/components/sections/ContactCTA";
import type { Metadata } from "next";
import { SITE_URL } from "@/data/business";

export const metadata: Metadata = {
  title: {
    absolute: "Ignis Intellect | Websites & WhatsApp AI for SA Businesses, West Coast & Winelands",
  },
  description:
    "Fast websites from R800/month and WhatsApp AI assistants for South African hospitality, trade and service businesses. Based in Vredenburg and Paarl, serving Cape Town and beyond. Book a free call.",
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main id="main" className="flex-grow">
        <Hero />
        <Stats />
        <Offers />
        <Services />
        <Portfolio />
        <Founder />
        <Testimonials />
        <Locations />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
