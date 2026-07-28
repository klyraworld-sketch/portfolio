import { useRef, useCallback, useEffect } from 'react';

const PROCESS_STEPS = [
  {
    title: 'Consultation',
    desc: 'Understanding your business, goals, and target audience.',
  },
  {
    title: 'Research & Strategy',
    desc: 'Market research, competitor analysis, and profiling.',
  },
  {
    title: 'Content Creation',
    desc: 'Compelling content across all channels and platforms.',
  },
  {
    title: 'Campaign Launch',
    desc: 'Execute strategy across channels, optimized for impact.',
  },
  {
    title: 'Monitoring & Optimization',
    desc: 'Track metrics, A/B test, and optimize for results.',
  },
  {
    title: 'Reporting & Growth',
    desc: 'Detailed reports on progress, ROI, and growth.',
  },
];

export default function ProcessTimeline({ bgClass = "bg-purple-dark" }) {
  const revealRefs = useRef([]);

  const addRevealRef = useCallback((el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sv-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`py-20 lg:h-screen px-4 sm:px-6 max-w-[100vw] mx-auto overflow-hidden ${bgClass} flex flex-col justify-center`}>
      <p
        ref={addRevealRef}
        className="text-center text-[0.7rem] font-semibold tracking-[1.5px] uppercase text-coral mb-2 sv-reveal"
      >
        Our Process
      </p>
      <h2
        ref={addRevealRef}
        className="text-center text-[clamp(2rem,4vw,3rem)] font-heading font-extrabold tracking-[-1px] m-0 mb-8 sv-reveal text-white"
      >
        How We Work
      </h2>

      {/* === DESKTOP: Horizontal zigzag === */}
      <div className="hidden md:block relative pointer-events-none group/timeline w-full px-4 lg:px-8">
        {/* Horizontal connector line — centered vertically and spanning full viewport width */}
        <div className="absolute w-[100vw] left-1/2 top-1/2 h-[2px] bg-white/10 -translate-x-1/2 -translate-y-1/2 z-0" />

        <div className="relative flex justify-between items-center">
          {PROCESS_STEPS.map((step, i) => {
            const isTop = i % 2 === 0;
            return (
              <div
                key={i}
                ref={addRevealRef}
                className="flex flex-col items-center relative sv-reveal group/step pointer-events-none"
                style={{ 
                  flex: '1 1 0%',
                  transitionDelay: `${i * 0.08}s` 
                }}
              >
                {/* Top card (even steps) */}
                {isTop && (
                  <div className="mb-3 w-full px-1">
                    <div className="bg-purple-light border border-white/10 px-3 py-3 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-all duration-300 ease-in-out group-hover/timeline:opacity-50 group-hover/timeline:blur-[3px] group-hover/step:!opacity-100 group-hover/step:!blur-none group-hover/step:-translate-y-1 group-hover/step:border-coral group-hover/step:shadow-[0_12px_40px_rgba(255,107,107,0.18)] pointer-events-auto cursor-default">
                      <h3 className="text-[0.85rem] font-heading font-bold m-0 mb-1 text-white text-center">
                        {step.title}
                      </h3>
                      <p className="text-[0.72rem] leading-[1.4] text-gray-muted m-0 font-body text-center">
                        {step.desc}
                      </p>
                    </div>
                    {/* Connector line from card to dot */}
                    <div className="mx-auto w-[2px] h-3 bg-white/10" />
                  </div>
                )}

                {/* Spacer for bottom cards — push dot down to center line */}
                {!isTop && <div className="mb-3 w-full px-1 invisible pointer-events-none">
                  <div className="px-3 py-3">
                    <h3 className="text-[0.85rem] m-0 mb-1">&nbsp;</h3>
                    <p className="text-[0.72rem] leading-[1.4] m-0">&nbsp;</p>
                  </div>
                  <div className="mx-auto w-[2px] h-3" />
                </div>}

                {/* Number circle on the line */}
                <div className="w-[30px] h-[30px] rounded-full bg-purple-dark border-2 border-coral flex items-center justify-center text-[0.65rem] font-extrabold text-coral z-10 shadow-[0_0_12px_rgba(255,107,107,0.15)] transition-all duration-300 group-hover/step:bg-coral group-hover/step:border-coral group-hover/step:text-white group-hover/step:scale-[1.3] group-hover/step:shadow-[0_0_20px_rgba(255,107,107,0.5)] shrink-0 pointer-events-auto cursor-default">
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Bottom card (odd steps) */}
                {!isTop && (
                  <div className="mt-3 w-full px-1">
                    <div className="mx-auto w-[2px] h-3 bg-white/10" />
                    <div className="bg-purple-light border border-white/10 px-3 py-3 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-all duration-300 ease-in-out group-hover/timeline:opacity-50 group-hover/timeline:blur-[3px] group-hover/step:!opacity-100 group-hover/step:!blur-none group-hover/step:translate-y-1 group-hover/step:border-coral group-hover/step:shadow-[0_12px_40px_rgba(255,107,107,0.18)] pointer-events-auto cursor-default">
                      <h3 className="text-[0.85rem] font-heading font-bold m-0 mb-1 text-white text-center">
                        {step.title}
                      </h3>
                      <p className="text-[0.72rem] leading-[1.4] text-gray-muted m-0 font-body text-center">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                )}

                {/* Spacer for top cards */}
                {isTop && <div className="mt-3 w-full px-1 invisible pointer-events-none">
                  <div className="mx-auto w-[2px] h-3" />
                  <div className="px-3 py-3">
                    <h3 className="text-[0.85rem] m-0 mb-1">&nbsp;</h3>
                    <p className="text-[0.72rem] leading-[1.4] m-0">&nbsp;</p>
                  </div>
                </div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* === MOBILE: Vertical layout === */}
      <div className="md:hidden relative pointer-events-none group/timeline">
        <div className="absolute left-[20px] top-0 bottom-0 w-[2px] bg-white/10" />

        {PROCESS_STEPS.map((step, i) => (
          <div
            key={i}
            ref={addRevealRef}
            className={`flex items-start w-full mb-2 relative sv-reveal group/step pointer-events-none ${
              i === PROCESS_STEPS.length - 1 ? "mb-0" : ""
            }`}
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <div className="w-[32px] h-[32px] rounded-full bg-purple-dark border-2 border-coral flex items-center justify-center text-[0.7rem] font-extrabold text-coral z-10 shadow-[0_0_12px_rgba(255,107,107,0.15)] transition-all duration-300 ml-1 mt-2 group-hover/step:bg-coral group-hover/step:border-coral group-hover/step:text-white group-hover/step:scale-110 group-hover/step:shadow-[0_0_20px_rgba(255,107,107,0.5)] shrink-0 pointer-events-auto cursor-default">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="flex-1 pl-2">
              <div className="bg-purple-light border border-white/10 px-4 py-3 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-all duration-300 ease-in-out group-hover/timeline:opacity-60 group-hover/timeline:blur-[3px] group-hover/step:!opacity-100 group-hover/step:!blur-none group-hover/step:-translate-y-1 group-hover/step:border-coral group-hover/step:shadow-[0_12px_40px_rgba(255,107,107,0.18)] pointer-events-auto cursor-default">
                <h3 className="text-[0.9rem] font-heading font-bold m-0 mb-1 text-white">{step.title}</h3>
                <p className="text-[0.8rem] leading-[1.4] text-gray-muted m-0 font-body">{step.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
