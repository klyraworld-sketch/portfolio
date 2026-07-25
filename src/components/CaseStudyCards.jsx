import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const caseStudies = [
  {
    category: 'SEO',
    title: 'TechVision SaaS Platform',
    metric: '300%',
    metricLabel: 'Organic Traffic Increase',
    desc: 'Comprehensive SEO overhaul that achieved first-page rankings for 15 competitive keywords.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-48 h-48 text-white opacity-5">
        <circle cx="17" cy="17" r="10" stroke="currentColor" strokeWidth="2.5" />
        <line x1="24.5" y1="24.5" x2="34" y2="34" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    )
  },
  {
    category: 'Social Media',
    title: 'EcoStyle Fashion Brand',
    metric: '250%',
    metricLabel: 'Engagement Growth',
    desc: 'Multi-platform social media strategy that transformed brand awareness and community engagement.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-48 h-48 text-white opacity-5">
        <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="28" cy="14" r="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="21" cy="28" r="5" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    category: 'PPC',
    title: 'GrowthBase B2B Platform',
    metric: '5x',
    metricLabel: 'Return on Ad Spend',
    desc: 'Data-driven PPC campaign delivering exceptional ROI across Google and LinkedIn Ads.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-48 h-48 text-white opacity-5">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
      </svg>
    )
  },
  {
    category: 'Content',
    title: 'DataFlow Analytics',
    metric: '150%',
    metricLabel: 'Lead Generation Increase',
    desc: 'Thought leadership content strategy that established industry authority and drove qualified leads.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-48 h-48 text-white opacity-5">
        <rect x="6" y="4" width="22" height="30" rx="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    category: 'Email',
    title: 'Meridian Health Network',
    metric: '45%',
    metricLabel: 'Conversion Rate Lift',
    desc: 'Personalized email automation sequences that dramatically improved patient engagement.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-48 h-48 text-white opacity-5">
        <rect x="4" y="10" width="32" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    category: 'Web Dev',
    title: 'NexGen Solutions Portal',
    metric: '200%',
    metricLabel: 'User Engagement',
    desc: 'Complete website redesign with modern UX that doubled user session duration.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-48 h-48 text-white opacity-5">
        <path d="M12 12L4 20L12 28" stroke="currentColor" strokeWidth="2.5" />
        <path d="M28 12L36 20L28 28" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    )
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

export default function CaseStudyCards() {
  return (
    <section id="case-study-cards" className="py-24 px-6 bg-purple-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {caseStudies.map((study, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="bg-off-white rounded-3xl overflow-hidden group cursor-pointer hover:shadow-2xl transition-all border border-purple-deep/5"
            >
              <div className="h-48 bg-purple-dark relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-deep to-purple-dark mix-blend-multiply opacity-50 z-10" />
                <div className="relative z-0 transform group-hover:scale-110 transition-transform duration-500">
                  {study.icon}
                </div>
              </div>
              <div className="p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-coral bg-coral/10 rounded-full px-3 py-1 inline-block">
                  {study.category}
                </span>
                <h3 className="text-xl font-heading font-bold text-purple-deep mt-4">
                  {study.title}
                </h3>
                <div className="mt-4">
                  <div className="text-4xl font-heading font-bold text-coral">
                    {study.metric}
                  </div>
                  <div className="text-sm font-medium text-purple-deep/60 uppercase tracking-wide mt-1">
                    {study.metricLabel}
                  </div>
                </div>
                <p className="text-purple-deep/70 text-sm mt-4 leading-relaxed line-clamp-3">
                  {study.desc}
                </p>
                <Link to="/contact" className="text-coral font-medium mt-6 inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                  View Details <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
