import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import MissionValues from "../components/MissionValues";
import PlatformIntegrations from "../components/PlatformIntegrations";
import FAQ from "../components/FAQ";

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" },
};

export default function AboutPage() {
  return (
    <motion.div {...pageTransition}>
      <PageHero
        title="Who We Are"
        subtitle="We are a passionate team of digital experts dedicated to helping businesses thrive in the digital landscape. Since 2026, we have been transforming brands through innovative strategies and creative excellence."
        badge="About Us"
      />
      <MissionValues />
      <PlatformIntegrations bgClass="bg-purple-dark" />
      <FAQ />
    </motion.div>
  );
}
