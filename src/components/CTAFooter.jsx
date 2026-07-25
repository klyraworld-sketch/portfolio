import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const childVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const CTAFooter = () => {
  return (
    <section id="cta-footer" className="py-24 px-6 bg-purple-dark relative overflow-hidden">
      {/* Decorative floating coral dots */}
      <div className="absolute top-12 left-[8%] w-3 h-3 bg-coral/30 rounded-full animate-float" />
      <div className="absolute top-20 right-[12%] w-2 h-2 bg-coral/20 rounded-full animate-float-delayed" />
      <div className="absolute bottom-16 left-[15%] w-2.5 h-2.5 bg-coral/25 rounded-full animate-float" />
      <div className="absolute bottom-24 right-[20%] w-3.5 h-3.5 bg-coral/20 rounded-full animate-float-delayed" />
      <div className="absolute top-1/2 left-[4%] w-2 h-2 bg-coral/15 rounded-full animate-float-delayed" />
      <div className="absolute top-1/3 right-[6%] w-2.5 h-2.5 bg-coral/20 rounded-full animate-float" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-3xl lg:text-5xl font-heading font-bold text-white leading-tight"
          variants={childVariants}
        >
          Ready to Transform Your Digital Presence?
        </motion.h2>

        <motion.p
          className="text-white/60 text-lg mt-6 font-body"
          variants={childVariants}
        >
          Join hundreds of businesses that trust Klyra World to drive their
          digital growth.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4 mt-10"
          variants={childVariants}
        >
          <Link
            to="/contact"
            className="bg-coral text-white rounded-full px-8 py-4 font-semibold font-body hover:bg-coral-light hover:shadow-lg hover:shadow-coral/25 transition-all duration-300 inline-block"
          >
            Get Started
          </Link>
          <Link
            to="/case-studies"
            className="border border-white/30 text-white rounded-full px-8 py-4 font-semibold font-body hover:bg-white hover:text-purple-deep transition-all duration-300 inline-block"
          >
            View Our Work
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CTAFooter;
