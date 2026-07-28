import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'We begin by understanding your business, goals, target audience, and current digital presence.',
  },
  {
    num: '02',
    title: 'Research & Strategy',
    desc: 'In-depth market research, competitor analysis, and audience profiling to develop a comprehensive strategy.',
  },
  {
    num: '03',
    title: 'Content Creation',
    desc: 'Compelling content across all channels — website copy, social media, and email campaigns.',
  },
  {
    num: '04',
    title: 'Campaign Launch',
    desc: 'Execute your strategy across selected channels, optimized for maximum impact.',
  },
  {
    num: '05',
    title: 'Monitoring & Optimization',
    desc: 'Continuously track metrics, A/B test variations, and optimize campaigns for better results.',
  },
  {
    num: '06',
    title: 'Reporting & Growth',
    desc: 'Detailed reports on progress, ROI, and new growth opportunities we identify.',
  },
];

export default function Process({ bgClass = "bg-purple-dark" }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { margin: "-20% 0px -20% 0px", once: false });

  // Auto-play
  useEffect(() => {
    if (isHovered || !isInView) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, isInView]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 ${bgClass} overflow-hidden`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="bg-coral text-white rounded-full px-6 py-2 font-heading font-bold inline-block text-sm tracking-wide uppercase">
            Our Working Process
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mt-6 leading-tight">
            How We <span className="text-coral">Work</span>
          </h2>
        </div>

        {/* Horizontal Timeline */}
        <div className="relative group/timeline">

          {/* === DESKTOP: Horizontal Layout === */}
          <div className="hidden md:block">
            {/* Horizontal connector line */}
            <div className="absolute top-[22px] left-0 right-0 h-[2px] bg-white/10 z-0" />

            {/* Progress fill */}
            <motion.div
              className="absolute top-[22px] left-0 h-[2px] bg-coral z-[1]"
              animate={{ width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />

            {/* Step dots row */}
            <div className="relative z-10 flex justify-between mb-10">
              {PROCESS_STEPS.map((step, i) => {
                const isActive = activeStep === i;
                const isPast = i <= activeStep;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className="flex flex-col items-center cursor-pointer group/step bg-transparent border-none outline-none"
                    style={{ width: `${100 / PROCESS_STEPS.length}%` }}
                  >
                    {/* Number circle */}
                    <div
                      className={`w-[44px] h-[44px] rounded-full flex items-center justify-center text-sm font-heading font-extrabold transition-all duration-300 shrink-0 ${
                        isActive
                          ? 'bg-coral text-white scale-125 shadow-[0_0_24px_rgba(255,107,107,0.5)]'
                          : isPast
                            ? 'bg-coral/80 text-white scale-100'
                            : 'bg-purple-dark border-2 border-white/15 text-white/40 scale-100'
                      } group-hover/step:scale-110`}
                    >
                      {step.num}
                    </div>
                    {/* Title under dot */}
                    <span
                      className={`mt-3 text-xs font-heading font-semibold tracking-wide uppercase transition-all duration-300 ${
                        isActive ? 'text-coral' : 'text-white/40'
                      } group-hover/step:text-white/70`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Cards row */}
            <div className="flex gap-4 justify-between">
              {PROCESS_STEPS.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <motion.div
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`relative flex-1 p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-purple-dark/80 border-coral/40 shadow-[0_8px_40px_rgba(255,107,107,0.12)]'
                        : 'bg-purple-dark/40 border-white/5 hover:border-white/15'
                    }`}
                    animate={{
                      scale: isActive ? 1.03 : 0.97,
                      opacity: isActive ? 1 : 0.5,
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    onMouseEnter={() => setActiveStep(i)}
                  >
                    {/* Watermark number */}
                    <div className="absolute -top-2 -right-1 text-[4rem] font-heading font-black text-white/[0.03] leading-none select-none pointer-events-none">
                      {step.num}
                    </div>

                    <h3 className={`text-base font-heading font-bold mb-2 transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/60'
                    }`}>
                      {step.title}
                    </h3>

                    {isActive && (
                      <div className="w-10 h-[2px] bg-coral mb-3 rounded-full" />
                    )}

                    <p className={`text-sm leading-relaxed font-body transition-colors duration-300 ${
                      isActive ? 'text-white/70' : 'text-white/30'
                    }`}>
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* === MOBILE: Vertical Layout === */}
          <div className="md:hidden space-y-4">
            {/* Vertical line */}
            <div className="absolute left-[21px] top-0 bottom-0 w-[2px] bg-white/10 z-0" />

            {PROCESS_STEPS.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 relative z-10"
                  onClick={() => setActiveStep(i)}
                >
                  {/* Number circle */}
                  <div
                    className={`w-[44px] h-[44px] rounded-full flex items-center justify-center text-sm font-heading font-extrabold transition-all duration-300 shrink-0 mt-1 ${
                      isActive
                        ? 'bg-coral text-white scale-110 shadow-[0_0_20px_rgba(255,107,107,0.4)]'
                        : 'bg-purple-dark border-2 border-white/15 text-white/40'
                    }`}
                  >
                    {step.num}
                  </div>

                  {/* Card */}
                  <div
                    className={`flex-1 p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? 'bg-purple-dark/80 border-coral/40 shadow-[0_8px_32px_rgba(255,107,107,0.1)]'
                        : 'bg-purple-dark/40 border-white/5'
                    }`}
                  >
                    <h3 className={`text-base font-heading font-bold mb-2 ${
                      isActive ? 'text-white' : 'text-white/50'
                    }`}>
                      {step.title}
                    </h3>
                    {isActive && (
                      <div className="w-10 h-[2px] bg-coral mb-3 rounded-full" />
                    )}
                    <p className={`text-sm leading-relaxed font-body ${
                      isActive ? 'text-white/70' : 'text-white/30'
                    }`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
