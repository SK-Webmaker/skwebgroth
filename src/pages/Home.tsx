import Hero from "../components/Hero";
import WorkSection from "../components/WorkSection";
import Services from "../components/Services";
import Approach from "../components/Approach";
import Testimonials from "../components/Testimonials";
import FinalCTA from "../components/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkSection />
      <Services />
      <Approach />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
