import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const caseStudies = [
  {
    title: 'Website',
    text: 'We build fast, responsive, and visually stunning websites that drive conversions and elevate your brand presence.',
    projects: [
      'E-commerce Redesign for TechVision',
      'Corporate Portal for NexGen Solutions',
      'Custom Booking System for Oasis Spa',
    ],
  },
  {
    title: 'Digital Marketing',
    text: 'Data-driven campaigns across SEO, PPC, and social media that maximize ROI and fuel sustainable growth.',
    projects: [
      '300% Organic Traffic Growth for DataFlow',
      '5x ROAS on LinkedIn Ads for GrowthBase',
      'Viral Social Media Campaign for EcoStyle',
    ],
  },
  {
    title: 'Graphic',
    text: 'Creative branding and graphic design solutions that capture your unique identity and leave a lasting impression.',
    projects: [
      'Complete Rebrand for Meridian Health',
      'Packaging Design for Bloom Botanicals',
      'Marketing Collateral for Explorer Group',
    ],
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
    <section id="case-studies" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-purple-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div>
          <span className="bg-coral text-white rounded-full px-6 py-2 font-heading font-bold inline-block">
            Work
          </span>
          <p className="text-white/70 mt-2 max-w-2xl">
            Explore real examples of how we have helped businesses achieve their goals.
          </p>
        </div>

        {/* Container */}
        <motion.div
          ref={ref}
          className="bg-purple-dark rounded-2xl md:rounded-[2.5rem] p-4 sm:p-8 lg:p-12 mt-12"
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
                <h3 className="text-xl font-heading font-bold text-white mb-4">
                  {study.title}
                </h3>
                <p className="text-white/80 text-base leading-relaxed mb-6">
                  {study.text}
                </p>
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-coral uppercase tracking-wider">Featured Work</h4>
                  <ul className="space-y-2">
                    {study.projects.map((project, pIndex) => (
                      <li key={pIndex} className="flex items-start gap-2 text-white/90 text-sm">
                        <span className="text-coral mt-0.5">▹</span>
                        <span>{project}</span>
                      </li>
                    ))}
                  </ul>
                </div>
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
