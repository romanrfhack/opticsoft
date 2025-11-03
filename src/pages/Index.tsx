import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Benefits } from "@/components/landing/Benefits";
import { Features } from "@/components/landing/Features";
import { Pricing } from "@/components/landing/Pricing";
import { DemoForm } from "@/components/landing/DemoForm";
import { TechStack } from "@/components/landing/TechStack";
import { Footer } from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Benefits />
      <Features />
      <Pricing />
      <DemoForm />
      <TechStack />
      <Footer />
    </div>
  );
};

export default Index;
