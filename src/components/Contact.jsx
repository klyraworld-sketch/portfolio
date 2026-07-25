import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Contact() {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setSubmitStatus('success');
          setIsSubmitting(false);
          e.target.reset();
          setTimeout(() => setSubmitStatus(null), 5000);
        },
        (error) => {
          console.error('FAILED...', error.text);
          setSubmitStatus('error');
          setIsSubmitting(false);
          setTimeout(() => setSubmitStatus(null), 5000);
        }
      );
  };

  return (
    <section id="contact" className="py-24 px-6 bg-purple-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center">
          <span className="bg-coral text-white rounded-full px-6 py-2 font-heading font-bold inline-block">
            Contact Us
          </span>
          <p className="text-purple-deep/70 mt-2">
            Ready to grow? Let&apos;s start a conversation
          </p>
        </div>

        {/* Container */}
        <div className="bg-purple-dark rounded-[2.5rem] p-8 lg:p-16 mt-12">
          <div className="lg:grid lg:grid-cols-5 gap-12 items-center">
            {/* Left Column — Form */}
            <motion.div
              className="lg:col-span-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >


              {/* Form Fields */}
              <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6">
                <motion.div variants={fieldVariants}>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Name"
                    className="bg-transparent border-b border-white/30 text-white py-3 w-full focus:border-coral outline-none transition-colors placeholder:text-gray-muted font-body"
                  />
                </motion.div>

                <motion.div variants={fieldVariants}>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email"
                    className="bg-transparent border-b border-white/30 text-white py-3 w-full focus:border-coral outline-none transition-colors placeholder:text-gray-muted font-body"
                  />
                </motion.div>

                <motion.div variants={fieldVariants}>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Phone Number"
                    onInput={(e) => { e.target.value = e.target.value.replace(/[^0-9+]/g, '') }}
                    className="bg-transparent border-b border-white/30 text-white py-3 w-full focus:border-coral outline-none transition-colors placeholder:text-gray-muted font-body"
                  />
                </motion.div>

                <motion.div variants={fieldVariants}>
                  <textarea
                    name="message"
                    required
                    placeholder="Message"
                    className="bg-transparent border-b border-white/30 text-white py-3 w-full focus:border-coral outline-none transition-colors placeholder:text-gray-muted font-body min-h-[120px] resize-none"
                  />
                </motion.div>

                <motion.div variants={fieldVariants}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-coral text-white rounded-full px-8 py-4 mt-6 w-full lg:w-auto font-semibold hover:bg-coral-light hover:shadow-lg hover:shadow-coral/25 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                  {submitStatus === 'success' && (
                    <p className="mt-4 text-green-400 font-medium">Message sent successfully! We'll be in touch soon.</p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="mt-4 text-red-400 font-medium">Oops, something went wrong. Please try again later.</p>
                  )}
                </motion.div>
                
              </form>
            </motion.div>

            {/* Right Column — Decorative */}
            <div className="lg:col-span-2 mt-12 lg:mt-0">
              <div className="relative flex flex-col items-center">
                {/* Floating accents */}
                <div className="absolute -top-6 -left-4 w-8 h-8 rounded-full bg-coral/20 animate-float" />
                <div className="absolute top-10 -right-2 w-5 h-5 rounded-full bg-coral/30 animate-float-delayed" />
                <div className="absolute bottom-16 -left-6 w-6 h-6 rounded-full bg-coral/15 animate-float-delayed" />
                <div className="absolute -bottom-2 right-6 w-4 h-4 rounded-full bg-coral/25 animate-float" />

                {/* Central element */}
                <div className="w-48 h-48 mx-auto rounded-full bg-coral/10 flex items-center justify-center">
                  <svg
                    className="w-20 h-20 text-coral"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>

                {/* Contact info */}
                <p className="text-white text-center mt-6 font-medium">
                  hello@klyraworld.com
                </p>
                <p className="text-gray-muted text-center text-sm mt-1">
                  +1 (555) 123-4567
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
