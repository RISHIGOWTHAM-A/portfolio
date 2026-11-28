import Hero from "@/components/hero/Hero";
import AboutSection from "@/components/about/AboutSection";
import WorkSection from "@/components/work/WorkSection";
import SiteSection from "@/components/site/SiteSection";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <WorkSection />
      <SiteSection />
      <Footer />
    </main>
  );
}
