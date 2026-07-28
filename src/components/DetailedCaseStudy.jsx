import React from 'react';
import { motion } from 'framer-motion';

export default function DetailedCaseStudy({ study }) {
  return (
    <div className="w-full bg-purple-dark text-white rounded-3xl overflow-hidden border border-purple-deep/30 mb-16 shadow-2xl">
      <div className="px-4 sm:px-6 lg:px-12 py-6 sm:py-12">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-coral mb-4 block">Featured Case Study</span>
            <h4 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold">{study.title}</h4>
            <p className="text-white/60 mt-4 max-w-2xl mx-auto text-sm leading-relaxed">{study.desc}</p>
          </div>

          {/* Metric Highlights — Horizontal Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12">
            <div className="flex gap-4 p-5 bg-purple-deep/20 rounded-xl border border-purple-deep/30 hover:border-coral/30 transition-colors">
              <div className="w-11 h-11 rounded-lg bg-coral/10 flex items-center justify-center flex-shrink-0 text-coral">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <div className="font-heading font-bold text-lg text-coral">77 Leads</div>
                <div className="text-xs text-white/50 mt-0.5">Cost-efficient acquisition</div>
              </div>
            </div>
            <div className="flex gap-4 p-5 bg-purple-deep/20 rounded-xl border border-purple-deep/30 hover:border-blue-400/30 transition-colors">
              <div className="w-11 h-11 rounded-lg bg-blue-400/10 flex items-center justify-center flex-shrink-0 text-blue-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
              </div>
              <div>
                <div className="font-heading font-bold text-lg text-blue-400">3.30% CTR</div>
                <div className="text-xs text-white/50 mt-0.5">459 link clicks</div>
              </div>
            </div>
            <div className="flex gap-4 p-5 bg-purple-deep/20 rounded-xl border border-purple-deep/30 hover:border-green-400/30 transition-colors">
              <div className="w-11 h-11 rounded-lg bg-green-400/10 flex items-center justify-center flex-shrink-0 text-green-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <div className="font-heading font-bold text-lg text-green-400">₹3,085 Spend</div>
                <div className="text-xs text-white/50 mt-0.5">₹40.07 per lead</div>
              </div>
            </div>
          </div>

          {/* Full-Width Screenshots */}
          <div className="space-y-6">
            {study.carouselImages?.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-purple-deep/10 rounded-xl overflow-hidden border border-purple-deep/30 shadow-lg"
              >
                <div className="bg-purple-deep/40 px-4 py-2 border-b border-purple-deep/20 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400/50"></div>
                  </div>
                  <span className="text-[10px] text-white/40 uppercase tracking-wider ml-2 font-semibold">Meta Ads Dashboard — Screen {idx + 1}</span>
                </div>
                <div className="p-4 bg-purple-dark/50">
                  <img src={img} alt={`Dashboard Proof ${idx + 1}`} className="w-full rounded shadow-sm" loading="lazy" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
