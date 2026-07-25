import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const caseStudies = [
  {
    text: 'For a B2B software company, we developed an SEO strategy that resulted in a first-page ranking for 15 key terms and a 300% increase in organic traffic.',
  },
  {
    text: 'For a national retail chain, we created a social media campaign that increased followers by 25% and generated a 20% increase in online sales.',
  },
  {
    text: 'For a growing SaaS startup, we built a content marketing engine that drove a 150% increase in qualified leads within 6 months.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function CaseStudies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="case-studies" className="py-24 px-6 bg-purple-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div>
          <span className="bg-coral text-white rounded-full px-6 py-2 font-heading font-bold inline-block">
            Case Studies
          </span>
          <p className="text-white/70 mt-2 max-w-2xl">
            Explore real examples of how we have helped businesses achieve their goals.
          </p>
        </div>

        {/* Container */}
        <motion.div
          ref={ref}
          className="bg-purple-dark rounded-[2.5rem] p-8 lg:p-12 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className="lg:grid lg:grid-cols-3 gap-0">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`p-6 lg:p-8 ${
                  index < caseStudies.length - 1
                    ? 'border-b border-white/20 lg:border-b-0'
                    : ''
                } ${
                  index < caseStudies.length - 1
                    ? 'lg:border-r lg:border-white/20'
                    : ''
                }`}
              >
                <p className="text-white/80 text-base leading-relaxed">
                  {study.text}
                </p>
                <a
                  href="#"
                  className="mt-6 text-coral hover:text-coral-light flex items-center gap-2 font-medium group"
                >
                  Learn more{' '}
                  <span className="group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
