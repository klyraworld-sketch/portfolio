import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FuzzyText from '../components/FuzzyText';

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: 'easeInOut' },
};

export default function NotFoundPage() {
  return (
    <motion.div {...pageTransition} className="min-h-screen bg-purple-dark flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-coral/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-light/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        <FuzzyText 
          baseIntensity={0.2} 
          hoverIntensity={0.8} 
          enableHover={true}
          color="#ff6b6b" // Coral color
          fontSize="clamp(6rem, 20vw, 15rem)"
          direction="both"
          glitchMode={true}
          glitchInterval={3000}
        >
          404
        </FuzzyText>
        
        <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mt-8 mb-6">
          Page Not Found
        </h1>
        
        <p className="text-white/70 max-w-md mx-auto text-lg mb-10">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <Link 
          to="/" 
          className="bg-coral hover:bg-coral-light text-white font-semibold py-4 px-8 rounded-full transition-all hover:scale-105 inline-flex items-center gap-2"
        >
          Return to Home
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18M3 12l6-6m-6 6l6 6" />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
}
