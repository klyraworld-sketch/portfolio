import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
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

const PageHero = ({ title, subtitle, badge }) => {
  return (
    <section className="pb-8 pt-24 md:py-32 md:pt-40 bg-purple-dark relative overflow-hidden">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(61,43,122,0.5)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,107,107,0.08)_0%,_transparent_50%)]" />

      {/* Decorative floating elements */}
      <div className="absolute top-20 left-[10%] w-3 h-3 bg-coral rounded-full animate-float opacity-40" />
      <div className="absolute top-32 right-[15%] w-2 h-2 bg-coral-light rounded-full animate-float-delayed opacity-30" />
      <div className="absolute bottom-24 left-[20%] w-4 h-4 border border-purple-mid rounded-sm rotate-45 animate-float-delayed opacity-30" />
      <div className="absolute bottom-16 right-[25%] w-2.5 h-2.5 bg-coral rounded-full animate-float opacity-25" />
      <div className="absolute top-1/2 left-[5%] w-3 h-3 border border-coral/30 rounded-sm rotate-12 animate-float opacity-20" />
      <div className="absolute top-24 left-[45%] w-2 h-2 bg-purple-mid rounded-full animate-float-delayed opacity-25" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {badge && (
          <motion.span
            className="border border-coral/30 rounded-full px-4 py-1.5 text-coral text-sm inline-block mb-6 font-body"
            variants={childVariants}
          >
            {badge}
          </motion.span>
        )}

        <motion.h1
          className="text-3xl sm:text-4xl lg:text-6xl font-heading font-bold text-white leading-tight"
          variants={childVariants}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            className="text-gray-muted text-lg mt-6 max-w-2xl mx-auto leading-relaxed font-body"
            variants={childVariants}
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
};

export default PageHero;
