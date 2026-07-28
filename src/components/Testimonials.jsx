import { useState } from 'react';
import BubbleMenu from './BubbleMenu';
import Carousel from './Carousel';

const testimonials = [
  {
    quote: 'Working with Klyra World transformed our online presence. Our organic traffic increased by 200% in just 6 months.',
    name: 'Sarah Chen',
    role: 'CEO, TechVision Inc.',
  },
  {
    quote: 'The PPC campaigns they managed delivered a 5x return on ad spend. Exceptional strategic thinking.',
    name: 'Marcus Rivera',
    role: 'CMO, GrowthBase',
  },
  {
    quote: 'Their social media strategy completely revitalized our brand. Engagement rates tripled within the first quarter.',
    name: 'Priya Patel',
    role: 'Founder, EcoStyle',
  },
  {
    quote: "Klyra World's content strategy helped us establish thought leadership in our industry. Highly recommended.",
    name: 'James Thornton',
    role: 'VP Marketing, DataFlow',
  },
  {
    quote: 'The team at Klyra World is professional, creative, and results-driven. A true partner in growth.',
    name: 'Amara Okafor',
    role: 'Director, NexGen Solutions',
  },
  {
    quote: 'From web development to SEO, they handle everything seamlessly. Our leads have never been higher.',
    name: 'David Kim',
    role: 'COO, Meridian Health',
  },
  {
    quote: 'The new website they designed is not only beautiful but incredibly fast. Conversions have doubled.',
    name: 'Emily Zhang',
    role: 'Product Manager, SwiftUI',
  },
  {
    quote: "Their attention to detail and proactive communication make them the best agency we've ever worked with.",
    name: 'Thomas Reed',
    role: 'Founder, NextLevel',
  },
  {
    quote: 'We saw a massive jump in our email open rates after they revamped our marketing strategy.',
    name: 'Jessica Albie',
    role: 'Marketing Director, Bloom',
  },
  {
    quote: "Klyra World's team acts as a true extension of our own. We trust them completely with our brand.",
    name: 'Ahmed Silva',
    role: 'CEO, Oasis Tech',
  },
  {
    quote: 'The ROI from their SEO efforts exceeded our expectations. Truly a data-driven agency.',
    name: 'Laura Croft',
    role: 'Head of Digital, Explorer Group',
  },
  {
    quote: 'Their innovative approach to paid social advertising helped us scale into new markets effortlessly.',
    name: 'Michael Chang',
    role: 'VP Sales, Global Reach',
  },
  {
    quote: 'Absolutely outstanding web development services. The user experience is flawless.',
    name: 'Olivia Martinez',
    role: 'Operations Director, Streamline',
  },
  {
    quote: 'They took the time to understand our complex industry and translated it into compelling content.',
    name: 'Robert Vance',
    role: 'CMO, Industrial Dynamics',
  },
  {
    quote: 'Since partnering with Klyra World, our brand visibility has skyrocketed across all channels.',
    name: 'Sophia Lee',
    role: 'Brand Manager, Aura',
  },
  {
    quote: 'An incredibly talented group of professionals who consistently deliver high-quality work on time.',
    name: 'Daniel Foster',
    role: 'CTO, Nexus Systems',
  },
];

export default function Testimonials() {
  const bubbleItems = testimonials.map((t, index) => {
    const layoutConfig = [
      { rotation: -3 },   // Sarah
      { rotation: 1 },    // Marcus
      { rotation: 4 },    // Priya
      { rotation: -4 },   // James
      { rotation: -1 },   // Amara
      { rotation: 3 },    // David
      { rotation: 2 },    // Emily
      { rotation: -2 },   // Thomas
      { rotation: 5 },    // Jessica
      { rotation: -5 },   // Ahmed
      { rotation: 1 },    // Laura
      { rotation: -3 },   // Michael
      { rotation: 4 },    // Olivia
      { rotation: -1 },   // Robert
      { rotation: 2 },    // Sophia
      { rotation: -4 },   // Daniel
    ];
    
    const config = layoutConfig[index] || { rotation: 0 };
    
    // Assign our brand coral/pink color to all hover states
    const hoverBg = '#FF6B6B';
    const hoverText = '#ffffff';

    return {
      label: (
        <div className="flex flex-col h-full justify-center items-center text-center px-4 md:px-8 max-w-sm">
          <svg className="w-8 h-8 opacity-20 mb-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.166 11 15c0 1.933-1.567 3.5-3.5 3.5-1.196 0-2.217-.545-2.917-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.69 21 13.166 21 15c0 1.933-1.567 3.5-3.5 3.5-1.196 0-2.217-.545-2.917-1.179z" />
          </svg>
          <p className="text-lg md:text-xl leading-snug">"{t.quote}"</p>
          <div className="mt-6">
            <p className="font-bold text-base font-heading">{t.name}</p>
            <p className="text-sm opacity-70 mt-1">{t.role}</p>
          </div>
        </div>
      ),
      href: '#',
      rotation: config.rotation,
      hoverStyles: { bgColor: hoverBg, textColor: hoverText }
    };
  });

  return (
    <section id="testimonials" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 bg-purple-dark relative overflow-hidden min-h-[450px] md:min-h-[600px] flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-coral text-white rounded-full px-6 py-2 font-heading font-bold inline-block">
            Testimonials
          </span>
          <p className="text-white/70 mt-4 max-w-lg mx-auto text-lg">
            Explore what our incredible clients have to say about working with Klyra World.
          </p>
        </div>

        <div className="hidden md:block w-full">
          <BubbleMenu
            logo={<span className="text-base tracking-wider uppercase">Reviews</span>}
            items={bubbleItems}
            menuBg="#2D1B69"
            menuContentColor="#ffffff"
            useFixedPosition={false}
            animationEase="back.out(1.2)"
            animationDuration={0.8}
            staggerDelay={0.08}
            className="mx-auto"
          />
        </div>

        <div className="block md:hidden w-full max-w-[280px] sm:max-w-[320px] mx-auto border border-coral/40 rounded-2xl bg-purple-dark shadow-xl overflow-hidden">
          <Carousel
            items={testimonials}
            baseWidth={280}
            autoplay={true}
            autoplayDelay={4000}
            pauseOnHover={true}
            loop={true}
            round={false}
          />
        </div>
        
      </div>
    </section>
  );
}
