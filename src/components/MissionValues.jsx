import { motion } from 'framer-motion';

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

const cardVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const RocketIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 4C24 4 18 12 18 24C18 30 20 35 24 40C28 35 30 30 30 24C30 12 24 4 24 4Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18 28L12 32L14 24"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M30 28L36 32L34 24"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="20" r="3" stroke="currentColor" strokeWidth="2.5" />
    <path
      d="M20 40C20 42 22 44 24 44C26 44 28 42 28 40"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EyeIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 24C4 24 10 12 24 12C38 12 44 24 44 24C44 24 38 36 24 36C10 36 4 24 4 24Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="24" cy="24" r="2.5" fill="currentColor" />
  </svg>
);

const HeartIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 42L6 24C2 20 2 14 6 10C10 6 16 6 20 10L24 14L28 10C32 6 38 6 42 10C46 14 46 20 42 24L24 42Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 18L10 22"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);

const cards = [
  {
    icon: RocketIcon,
    title: 'Our Mission',
    description:
      'To empower businesses with innovative digital strategies that drive measurable growth and lasting success in the digital landscape.',
    bgClass: 'bg-off-white',
    textClass: 'text-purple-deep',
    descClass: 'text-purple-deep/70',
    iconClass: 'text-coral',
  },
  {
    icon: EyeIcon,
    title: 'Our Vision',
    description:
      "To be the world's most trusted digital partner, transforming how businesses connect with their audiences through cutting-edge technology and creative excellence.",
    bgClass: 'bg-purple-mid border border-white/10',
    textClass: 'text-white',
    descClass: 'text-white/70',
    iconClass: 'text-coral',
  },
  {
    icon: HeartIcon,
    title: 'Our Values',
    description:
      'Transparency, innovation, and results-driven approach. We believe in building lasting partnerships based on trust, creativity, and measurable outcomes.',
    bgClass: 'bg-coral',
    textClass: 'text-white',
    descClass: 'text-white/80',
    iconClass: 'text-white',
  },
];

const MissionValues = () => {
  return (
    <section id="mission-values" className="py-24 px-6 bg-purple-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="border border-coral/30 rounded-full px-4 py-1.5 text-coral text-sm inline-block font-body">
            Why Choose Us
          </span>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className={`${card.bgClass} rounded-3xl p-8 min-h-[300px] flex flex-col cursor-default`}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <card.icon className={`w-12 h-12 ${card.iconClass}`} />
              <h3
                className={`text-2xl font-heading font-bold mt-6 ${card.textClass}`}
              >
                {card.title}
              </h3>
              <p
                className={`mt-4 leading-relaxed font-body ${card.descClass}`}
              >
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MissionValues;
