import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { LogoCloud } from "@/components/home/LogoCloud";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <LogoCloud />
      <ServicesPreview />
      <FeaturedProjects />
      <Testimonials />
      <CTA />
    </div>
  );
}
