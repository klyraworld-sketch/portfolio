import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ImageCarousel from './ImageCarousel';
import DetailedCaseStudy from './DetailedCaseStudy';

/* ─── PROJECT DATA ─── */
const categories = [
  {
    id: 'all',
    label: 'All Projects',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
    ),
  },
  {
    id: 'website',
    label: 'Website Development',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
    ),
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
    ),
  },
  {
    id: 'graphic-design',
    label: 'Graphic Design & Branding',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
    ),
  },
];

const projects = [
  {
    id: 1,
    category: 'website',
    tag: 'Holiday Homes',
    title: 'Urban Holiday Homes',
    description: 'A premium, highly-converting booking platform designed exclusively for luxury vacation rentals in Dubai.',
    metric: '100%',
    metricLabel: 'Booking Increase',
    carouselImages: ['/urban-1.jpg', '/urban-2.jpg', '/urban-3.jpg'],
    link: 'https://www.urbanholidayhomes.com/',
  },
  {
    id: 2,
    category: 'digital-marketing',
    tag: 'Lead Generation',
    title: 'Urban Holiday Homes Ads',
    description: 'Highly targeted Meta Ads campaign generating 77 high-quality booking inquiries at an incredibly low cost per acquisition. The campaign maintained an impressive 3.30% CTR and drove over 450 link clicks.',
    metric: '₹40',
    metricLabel: 'Cost Per Lead',
    carouselImages: ['/uhh-ads-1.png', '/uhh-ads-2.png', '/uhh-ads-3.png', '/uhh-ads-4.png'],
    imageFit: 'contain',
  },
  {
    id: 3,
    category: 'graphic-design',
    tag: 'Coming Soon',
    title: 'Portfolio Update in Progress',
    description: 'We are currently curating our latest visual identity, branding, and packaging projects. Check back soon to see our creative work!',
    metric: '2026',
    metricLabel: 'Stay Tuned',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-24 h-24 text-white opacity-10">
        <path d="M20 4L34 11V29L20 36L6 29V11L20 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

/* ─── ANIMATIONS ─── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

/* ─── COMPONENT ─── */
export default function CaseStudyCards() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const activeLabel = categories.find((c) => c.id === activeCategory)?.label || 'All Projects';

  // Check if it's the DM-only view
  const isDMOnly = activeCategory === 'digital-marketing';
  const dmProject = projects.find((p) => p.category === 'digital-marketing');

  return (
    <div id="case-study-cards" className="bg-purple-dark pb-12 md:pb-24 pt-12 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* ═══ SIDEBAR ═══ */}
          <aside className="lg:col-span-3">
            {/* Mobile toggle */}
            <button
              className="lg:hidden w-full flex items-center justify-between bg-purple-deep/40 border border-purple-deep/60 rounded-2xl px-5 py-4 mb-4 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="flex items-center gap-3 font-heading font-semibold">
                <svg className="w-5 h-5 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                {activeLabel}
              </span>
              <svg className={`w-5 h-5 transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>

            {/* Category list */}
            <div className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block lg:sticky lg:top-28`}>
              <div className="bg-purple-deep/30 border border-purple-deep/40 rounded-2xl p-4 backdrop-blur-sm">
                <h3 className="text-xs font-bold uppercase tracking-widest text-coral px-4 pt-2 pb-4">
                  Browse Categories
                </h3>
                <nav className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { setActiveCategory(cat.id); setMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-medium transition-all duration-200 cursor-pointer ${
                        activeCategory === cat.id
                          ? 'bg-coral text-white shadow-lg shadow-coral/20'
                          : 'text-white/60 hover:text-white hover:bg-purple-deep/40'
                      }`}
                    >
                      <span className={activeCategory === cat.id ? 'text-white' : 'text-coral/70'}>{cat.icon}</span>
                      {cat.label}
                      {activeCategory === cat.id && (
                        <svg className="w-4 h-4 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      )}
                    </button>
                  ))}
                </nav>

                {/* Stats badge */}
                <div className="mt-6 mx-2 mb-2 p-4 rounded-xl bg-purple-dark/60 border border-purple-deep/30">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-coral">Projects Delivered</span>
                  </div>
                  <div className="text-3xl font-heading font-bold text-white">10+</div>
                  <div className="text-xs text-white/50 mt-1">across multiple industries</div>
                </div>
              </div>
            </div>
          </aside>

          {/* ═══ MAIN CONTENT ═══ */}
          <main className="lg:col-span-9">
            {/* Section Header */}
            <div className="mb-10 pb-6 border-b border-purple-deep/30">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-1.5 h-8 bg-coral rounded-full" />
                <h2 className="text-2xl md:text-4xl font-heading font-bold text-white">{activeLabel}</h2>
              </div>
              <p className="text-white/50 text-sm md:text-base ml-5">
                {activeCategory === 'all' && 'Explore all our projects across web development, digital marketing, and creative design.'}
                {activeCategory === 'website' && 'Custom websites, e-commerce platforms, and web applications built for performance and conversion.'}
                {activeCategory === 'digital-marketing' && 'Data-driven campaigns across SEO, PPC, and social media that maximize ROI.'}
                {activeCategory === 'graphic-design' && 'Creative visual identities, UI/UX, and marketing collateral that leave a lasting impression.'}
              </p>
            </div>

            {/* Digital Marketing → DetailedCaseStudy */}
            {isDMOnly && dmProject ? (
              <DetailedCaseStudy study={dmProject} />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {filteredProjects.map((project) => {
                    // Skip DM projects in "All" view — we show them as cards
                    const isDM = project.category === 'digital-marketing';

                    return (
                      <motion.div
                        key={project.id}
                        variants={cardVariants}
                        whileHover={{ y: -4 }}
                        onClick={() => project.link && window.open(project.link, '_blank')}
                        className={`group rounded-2xl overflow-hidden border border-purple-deep/30 bg-purple-deep/15 backdrop-blur-sm hover:border-coral/30 transition-all duration-300 flex flex-col ${
                          project.link ? 'cursor-pointer' : ''
                        }`}
                      >
                        {/* Card Image */}
                        <div className="h-44 sm:h-52 relative overflow-hidden bg-purple-dark">
                          {project.carouselImages ? (
                            <ImageCarousel images={project.carouselImages} interval={3500} objectFit={project.imageFit || 'cover'} />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-deep/40 to-purple-dark">
                              {project.icon}
                            </div>
                          )}
                          {/* Tag pill */}
                          <div className="absolute top-3 left-3 z-10">
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-black/60 text-coral backdrop-blur-md px-3 py-1.5 rounded-full border border-coral/20">
                              {project.tag}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-6 flex flex-col flex-1">
                          <h3 className="text-lg font-heading font-bold text-white group-hover:text-coral transition-colors mb-2">
                            {project.title}
                          </h3>

                          {/* Metric */}
                          <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-3xl font-heading font-bold text-coral">{project.metric}</span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-white/40">{project.metricLabel}</span>
                          </div>

                          <p className="text-white/55 text-sm leading-relaxed line-clamp-3 mb-5">
                            {project.description}
                          </p>

                          <div className="mt-auto">
                            {project.link ? (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-2 bg-coral/10 text-coral px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-coral hover:text-white transition-all"
                              >
                                Visit Website <span>↗</span>
                              </a>
                            ) : (
                              <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 bg-purple-deep/40 text-white/70 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-coral hover:text-white transition-all"
                              >
                                View Details <span>→</span>
                              </Link>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
