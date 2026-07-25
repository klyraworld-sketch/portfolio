import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" },
};

export default function ContactPage() {
  return (
    <motion.div {...pageTransition}>
      <PageHero
        title="Get In Touch"
        subtitle="Ready to take your digital presence to the next level? We would love to hear from you. Reach out and let us start building something great together."
        badge="Contact Us"
      />
      <Contact />
      <FAQ />
    </motion.div>
  );
}
