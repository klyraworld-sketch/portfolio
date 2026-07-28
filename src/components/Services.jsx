import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PixelTransition from "./PixelTransition";

const services = [
  {
    title: "SEO Optimization",
    desc: "Boost your search rankings with data-driven SEO strategies that deliver sustainable organic growth.",
    cardClass: "bg-purple-mid border border-white/10",
    textClass: "text-white",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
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
    title: "Pay-Per-Click Advertising",
    desc: "Maximize ROI with targeted PPC campaigns across Google, Meta, and beyond.",
    cardClass: "bg-coral",
    textClass: "text-white",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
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
    cardClass: "bg-purple-mid",
    textClass: "text-white",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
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
    cardClass: "bg-purple-mid border border-white/10",
    textClass: "text-white",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="4"
          y="10"
          width="28"
          height="20"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M4 13L18 23L32 13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="31" cy="10" r="5" fill="currentColor" opacity="0.9" />
      </svg>
    ),
  },
  {
    title: "Content Strategy",
    desc: "Develop compelling content that tells your story and establishes thought leadership.",
    cardClass: "bg-purple-mid",
    textClass: "text-white",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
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
    cardClass: "bg-coral",
    textClass: "text-white",
    icon: (
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Services({ preview = false, bgClass = "bg-purple-dark" }) {
  const displayedServices = preview ? services.slice(0, 3) : services;

  return (
    <motion.section
      id="services"
      className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 ${bgClass}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex-1">
            <span className="bg-coral text-white rounded-full px-6 py-2 font-heading font-bold text-lg inline-block w-fit mb-4">
              Services
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
              Comprehensive Services for{" "}
              <span className="text-coral">Digital Growth</span>
            </h2>
          </div>
          <p className="text-white/70 max-w-2xl">
            At our digital agency, we offer a range of services to help
            businesses grow and succeed online.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mt-10 sm:mt-16 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {displayedServices.map((service, index) => {
            const getPixelColor = (cardClass) => {
              if (cardClass.includes("bg-coral")) return "#3d2b7a"; // White transition on coral
              if (cardClass.includes("bg-purple-mid")) return "#FF6B6B"; // Coral transition on dark purple
              return "#1A0E3E"; // Dark purple transition on white
            };

            const getShadowClass = (cardClass) => {
              if (cardClass.includes("bg-coral")) return "shadow-[8px_8px_0px_0px_#2D1B69]";
              return "shadow-[8px_8px_0px_0px_#FF6B6B]";
            };

            return (
              <Link
                to="/services"
                key={index}
                className="block group min-h-[280px] h-auto"
              >
                <motion.div
                  variants={cardVariants}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  <PixelTransition
                    firstContent={
                      <div
                        className={`${service.cardClass} rounded-3xl p-6 sm:p-8 w-full h-full flex flex-col justify-between`}
                      >
                        <div>
                          <div className={service.textClass}>
                            {service.icon}
                          </div>
                          <h3
                            className={`text-3xl font-heading font-bold mt-6 ${service.textClass}`}
                          >
                            {service.title}
                          </h3>
                        </div>
                      </div>
                    }
                    secondContent={
                      <div
                        className={`${service.cardClass} rounded-3xl p-6 sm:p-8 w-full h-full flex flex-col justify-between`}
                      >
                        <div>
                          <h3
                            className={`text-2xl font-heading font-bold ${service.textClass}`}
                          >
                            {service.title}
                          </h3>
                          <p
                            className={`mt-4 text-base opacity-90 leading-relaxed ${service.textClass}`}
                          >
                            {service.desc}
                          </p>
                        </div>
                        <div
                          className={`flex items-center gap-2 font-medium mt-6 ${service.textClass}`}
                        >
                          Learn more
                          <span
                            aria-hidden="true"
                            className="group-hover:translate-x-2 transition-transform"
                          >
                            →
                          </span>
                        </div>
                      </div>
                    }
                    gridSize={7}
                    pixelColor={getPixelColor(service.cardClass)}
                    animationStepDuration={0.3}
                    aspectRatio="0"
                    className={`rounded-3xl transition-transform hover:-translate-y-1 hover:-translate-x-1 duration-300 w-full h-full ${getShadowClass(service.cardClass)}`}
                  />
                </motion.div>
              </Link>
            );
          })}
        </motion.div>

        {preview && (
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 font-semibold text-lg text-coral hover:gap-4 transition-all"
            >
              View All Services <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </motion.section>
  );
}
