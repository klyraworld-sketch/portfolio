import { motion } from "framer-motion";
import PageHero from "../components/PageHero";
import CaseStudyCards from "../components/CaseStudyCards";
import CaseStudies from "../components/CaseStudies";
import Testimonials from "../components/Testimonials";

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" },
};

export default function CaseStudiesPage() {
  return (
    <motion.div {...pageTransition}>
      <PageHero
        title="Our Work"
        subtitle="Explore real examples of how our digital strategies have driven measurable growth and success for businesses across industries."
        badge="Case Studies"
      />
      <CaseStudyCards />
      <CaseStudies />
      <Testimonials />
    </motion.div>
  );
}
