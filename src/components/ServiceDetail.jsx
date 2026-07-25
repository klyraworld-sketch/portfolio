import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Folder from "./Folder";

const services = [
  {
    title: "Search Engine Optimization",
    desc: "Boost your search rankings with data-driven SEO strategies that deliver sustainable organic growth.",
    features: [
      "Technical SEO audits & optimization",
      "Keyword research & content strategy",
      "Link building & authority growth",
      "Local SEO & Google Business Profile",
    ],
    icon: (
      <svg
        width="96"
        height="96"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-coral"
      >
        <circle
          cx="17"
          cy="17"
          r="10"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
        />
        <line
          x1="24.5"
          y1="24.5"
          x2="34"
          y2="34"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="12"
          y="20"
          width="3"
          height="7"
          rx="1"
          fill="currentColor"
          opacity="0.5"
          transform="rotate(180 13.5 23.5)"
        />
        <rect
          x="16"
          y="18"
          width="3"
          height="9"
          rx="1"
          fill="currentColor"
          opacity="0.7"
          transform="rotate(180 17.5 22.5)"
        />
        <rect
          x="20"
          y="15"
          width="3"
          height="12"
          rx="1"
          fill="currentColor"
          opacity="0.9"
          transform="rotate(180 21.5 21)"
        />
      </svg>
    ),
  },
  {
    title: "PPC Advertising",
    desc: "Maximize ROI with targeted PPC campaigns across Google, Meta, and beyond.",
    features: [
      "Google Ads campaign management",
      "Social media advertising (Meta, LinkedIn)",
      "Retargeting & display campaigns",
      "Conversion tracking & optimization",
    ],
    icon: (
      <svg
        width="96"
        height="96"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-coral"
      >
        <circle
          cx="20"
          cy="20"
          r="14"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="20"
          cy="20"
          r="8"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
        <path
          d="M30 30L36 36"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M33 33L36 30"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M33 33L30 36"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Social Media Marketing",
    desc: "Build your brand presence and engage audiences across all major social platforms.",
    features: [
      "Platform strategy & content calendars",
      "Community management & engagement",
      "Influencer partnership coordination",
      "Social media analytics & reporting",
    ],
    icon: (
      <svg
        width="96"
        height="96"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-coral"
      >
        <circle
          cx="14"
          cy="14"
          r="5"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="28"
          cy="14"
          r="5"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="21"
          cy="28"
          r="5"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <line
          x1="18"
          y1="16"
          x2="24"
          y2="16"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <line
          x1="16"
          y1="18"
          x2="19"
          y2="24"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <line
          x1="26"
          y1="18"
          x2="23"
          y2="24"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
      </svg>
    ),
  },
  {
    title: "Email Marketing",
    desc: "Create personalized email campaigns that nurture leads and drive conversions.",
    features: [
      "Automated email sequence design",
      "Newsletter creation & management",
      "A/B testing & optimization",
      "List segmentation & personalization",
    ],
    icon: (
      <svg
        width="96"
        height="96"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-coral"
      >
        <rect
          x="4"
          y="10"
          width="32"
          height="20"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M4 13L20 23L36 13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="35" cy="10" r="5" fill="currentColor" opacity="0.9" />
      </svg>
    ),
  },
  {
    title: "Content Strategy",
    desc: "Develop compelling content that tells your story and establishes thought leadership.",
    features: [
      "Blog & article creation",
      "Video & multimedia content",
      "Brand storytelling & copywriting",
      "Content performance analytics",
    ],
    icon: (
      <svg
        width="96"
        height="96"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-coral"
      >
        <rect
          x="6"
          y="4"
          width="22"
          height="30"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <line
          x1="11"
          y1="12"
          x2="23"
          y2="12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
        <line
          x1="11"
          y1="17"
          x2="23"
          y2="17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
        <line
          x1="11"
          y1="22"
          x2="19"
          y2="22"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M28 22L34 16L37 19L31 25L28 26L28 22Z"
          fill="currentColor"
          opacity="0.8"
        />
      </svg>
    ),
  },
  {
    title: "Web Development",
    desc: "Build fast, responsive, and stunning websites that convert visitors into customers.",
    features: [
      "Custom responsive web design",
      "E-commerce development",
      "Performance optimization & SEO",
      "Ongoing maintenance & support",
    ],
    icon: (
      <svg
        width="96"
        height="96"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-coral"
      >
        <path
          d="M12 12L4 20L12 28"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 12L36 20L28 28"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="22"
          y1="8"
          x2="18"
          y2="32"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    ),
  },
];

export default function ServiceDetail() {
  return (
    <section id="service-details" className="py-24 px-6 bg-purple-dark">
      <div className="max-w-7xl mx-auto">
        {services.map((service, index) => {
          const isEven = index % 2 !== 0; // 0-indexed, so 1,3,5 are "even" in layout logic (right-side image)

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center mb-32 last:mb-0 ${isEven ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Text Side */}
              <div className="flex-1">
                <span className="bg-coral/10 text-coral rounded-full px-4 py-1.5 text-sm font-semibold inline-block">
                  {service.title}
                </span>
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white mt-4">
                  {service.title}
                </h2>
                <p className="text-white/70 mt-4 leading-relaxed text-lg">
                  {service.desc}
                </p>

                <ul className="flex flex-col gap-3 mt-8">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <svg
                        className="w-6 h-6 text-coral shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="text-coral font-semibold mt-8 inline-flex items-center gap-2 hover:gap-4 transition-all"
                >
                  Get Started <span>→</span>
                </Link>
              </div>

              {/* Visual Side */}
              <div className="flex-1 w-full">
                <div className="bg-purple-mid rounded-3xl p-8 min-h-[300px] lg:min-h-[400px] flex items-center justify-center relative overflow-hidden group">
                  {/* Decorative background elements */}
                  <div className="absolute top-10 left-10 w-24 h-24 bg-coral/10 rounded-full blur-xl group-hover:bg-coral/20 transition-all duration-500"></div>
                  <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-light/20 rounded-full blur-xl group-hover:scale-150 transition-all duration-700"></div>

                  {/* Icon */}
                  <motion.div
                    // whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10"
                  >
                    <Folder
                      color={isEven ? "#FF6B6B" : "#1A0E3E"}
                      size={1.5}
                      items={service.features
                        .slice(0, 3)
                        .map((feature, fIndex) => (
                          <div
                            key={fIndex}
                            className="relative w-full h-full flex items-center justify-center"
                          >
                            <div
                              className="absolute w-[300%] h-[300%] flex items-center justify-center text-center font-bold text-purple-deep"
                              style={{
                                transform: "scale(0.333)",
                                transformOrigin: "center",
                              }}
                            >
                              <span className="text-xl px-4 leading-tight">
                                {feature}
                              </span>
                            </div>
                          </div>
                        ))}
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
