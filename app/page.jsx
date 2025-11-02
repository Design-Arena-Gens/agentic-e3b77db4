"use client";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Stats from "../components/Stats";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <main>
      <Hero />
      <Features />
      <Stats />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}
