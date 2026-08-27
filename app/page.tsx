import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import StartupForm from "@/components/sections/StartupForm";
import Footer from "@/components/sections/Footer";
import CTA from "@/components/sections/CTA";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
     
      <Navbar />
      <Hero />
      <TrustedBy />
      <Stats/>
      <Features />
      <HowItWorks />
      <Testimonials/>
      <StartupForm />
      <CTA/>
      <Footer/>
    </>
  );
}