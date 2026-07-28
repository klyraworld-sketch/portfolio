import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import DotField from "./DotField";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const childVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen min-h-[100dvh] flex items-center bg-purple-dark relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={60}
          glowRadius={250}
          sparkle={true}
          waveAmplitude={0}
          cursorRadius={400}
          cursorForce={0.2}
          gradientFrom="rgba(255, 107, 107, 0.9)" /* coral */
          gradientTo="rgba(61, 43, 122, 1)" /* purple-mid */
          glowColor="rgba(255, 107, 107, 0.1)" /* coral tint */
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 70% 50%, rgba(61,43,122,0.3) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-12 sm:py-20 lg:py-24 lg:grid lg:grid-cols-2 gap-12 items-center w-full pointer-events-none">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col pointer-events-auto"
        >
          <motion.h1
            variants={childVariants}
            className="text-3xl sm:text-5xl lg:text-7xl font-heading font-bold text-white leading-tight"
          >
            Transforming Your Digital Presence Into{" "}
            <span className="text-coral">Real Growth</span>
          </motion.h1>
          <motion.p
            variants={childVariants}
            className="text-gray-muted text-lg mt-6 leading-relaxed max-w-xl"
          >
            We help businesses grow and succeed online through strategic SEO,
            PPC, social media marketing, web development, and content creation.
          </motion.p>
          <motion.div
            variants={childVariants}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 w-full sm:w-auto"
          >
            <Link
              to="/contact"
              className="bg-coral text-white rounded-full px-6 py-3.5 sm:px-8 sm:py-4 text-center font-semibold hover:bg-coral-light hover:shadow-lg hover:shadow-coral/25 transition-all"
            >
              Book a Consultation
            </Link>
            <Link
              to="/work"
              className="border border-white/30 text-white rounded-full px-6 py-3.5 sm:px-8 sm:py-4 text-center hover:bg-white/10 transition-all"
            >
              Our Work →
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
