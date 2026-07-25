import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'What services does Klyra World offer?',
    a: 'We offer comprehensive digital services including SEO optimization, PPC advertising, social media marketing, email marketing, content strategy, and web development. Each service is tailored to your specific business goals and target audience.'
  },
  {
    q: 'How long does it take to see results?',
    a: 'Results vary by service. SEO typically shows significant improvements within 3-6 months, while PPC campaigns can generate immediate traffic. Social media growth is usually visible within 1-3 months. We provide regular progress reports to keep you informed.'
  },
  {
    q: 'What is your pricing model?',
    a: 'We offer flexible pricing based on your needs — from project-based pricing for one-time work to monthly retainers for ongoing services. Contact us for a free consultation and custom quote tailored to your budget and objectives.'
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Absolutely! We work with businesses of all sizes, from startups to enterprise companies. Our strategies are scalable and can be customized to fit any budget while still delivering meaningful results.'
  },
  {
    q: 'How do you measure success?',
    a: 'We use key performance indicators (KPIs) aligned with your business goals — such as organic traffic growth, conversion rates, ROI on ad spend, engagement metrics, and lead generation. You receive detailed monthly reports with clear analytics.'
  },
  {
    q: 'Can I cancel my contract anytime?',
    a: 'Yes, we believe in earning your business every month. Our contracts are flexible with no long-term lock-in. We require a 30-day notice for cancellation, giving us time to ensure a smooth transition.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 px-6 bg-purple-dark">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <span className="bg-coral text-white rounded-full px-6 py-2 font-heading font-bold text-lg inline-block">
            Frequently Asked Questions
          </span>
          <p className="text-white/70 mt-4 text-lg">
            Everything you need to know about working with us.
          </p>
        </div>

        <div className="flex flex-col gap-4 mt-12">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const isEven = index % 2 === 0;
            
            // Alternating colors for active state
            let activeClass = '';
            if (isOpen) {
              activeClass = isEven ? 'bg-coral text-white border-transparent shadow-lg' : 'bg-purple-mid text-white border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.1)]';
            } else {
              activeClass = 'bg-off-white text-purple-deep border border-purple-deep/5';
            }

            return (
              <div 
                key={index} 
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${activeClass}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 lg:p-8 text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-lg font-heading font-semibold pr-8">
                    {faq.q}
                  </span>
                  <div className={`shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 border-white text-white' : 'border-purple-deep/20 text-purple-deep/50'}`}>
                    <span className="text-xl leading-none relative top-[-1px]">{isOpen ? '−' : '+'}</span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 lg:px-8 pb-6 lg:pb-8">
                        <div className={`border-t mb-4 ${isOpen ? 'border-white/20' : 'border-purple-deep/10'}`}></div>
                        <p className={`text-base leading-relaxed ${isOpen ? 'text-white/90' : 'text-purple-deep/70'}`}>
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
