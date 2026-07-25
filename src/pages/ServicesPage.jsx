import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import Services from "../components/Services";
import ServiceDetail from "../components/ServiceDetail";
import ServiceMarquee from "../components/ServiceMarquee";
import ProcessTimeline from "../components/ProcessTimeline";

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" },
};

export default function ServicesPage() {
  return (
    <motion.div {...pageTransition}>
      <PageHero
        title="Our Services"
        subtitle="We offer a full suite of digital marketing services designed to help your business grow, engage your audience, and achieve measurable results."
        badge="What We Do"
      />
      <ServiceMarquee />
      {/* <Services bgClass="bg-purple-dark" /> */}
      <ServiceDetail />
      <ProcessTimeline bgClass="bg-purple-dark" />
    </motion.div>
  );
}
