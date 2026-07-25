import { motion } from "framer-motion";
import Hero from "../components/Hero";
import PlatformIntegrations from "../components/PlatformIntegrations";
import Services from "../components/Services";
import ProcessTimeline from "../components/ProcessTimeline";
import Testimonials from "../components/Testimonials";
import CTAFooter from "../components/CTAFooter";

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" },
};

export default function HomePage() {
  return (
    <motion.div {...pageTransition}>
      <Hero />
      <PlatformIntegrations />
      <Services preview={true} />
      <ProcessTimeline />
      <Testimonials />
      <CTAFooter />
    </motion.div>
  );
}
