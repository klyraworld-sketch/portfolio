import { Link } from 'react-router-dom';
import './ServiceMarquee.css';

export default function ServiceMarquee() {
  // Using the exact text provided in the HTML snippet
  const marqueeItems = [
    { text: "SEO Optimization", href: "/services" },
    { text: "Pay-Per-Click Advertising", href: "/services" },
    { text: "Social Media Marketing", href: "/services" },
    { text: "Email Marketing", href: "/services" },
    { text: "Content Strategy", href: "/services" },
    { text: "Web Development", href: "/services" }
  ];

  // We duplicate the items enough times to ensure a seamless loop.
  // 4 sets should be plenty to fill most ultra-wide screens.
  const duplicatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="service-marquee-wrapper relative z-20">
      <div className="marquee-tilt-container">
      {/* Row 1: Solid Text moving Left */}
      <div className="service-marquee-row row-solid row-bg-1">
        <div className="animate-marquee-left flex w-max">
          <div className="service-marquee-content">
            {duplicatedItems.map((item, index) => (
              <span key={`outline1-${index}`} className="flex items-center">
                <Link to={item.href} className="hover:no-underline">{item.text}</Link>
                <span className="separator">-</span>
              </span>
            ))}
          </div>
          {/* Duplicate set for seamless infinite scroll */}
          <div className="service-marquee-content">
            {duplicatedItems.map((item, index) => (
              <span key={`outline2-${index}`} className="flex items-center">
                <Link to={item.href} className="hover:no-underline">{item.text}</Link>
                <span className="separator">-</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Solid Text moving Right */}
      <div className="service-marquee-row row-solid row-bg-2">
        <div className="animate-marquee-right flex w-max">
          <div className="service-marquee-content">
            {duplicatedItems.map((item, index) => (
              <span key={`solid1-${index}`} className="flex items-center">
                <Link to={item.href} className="hover:no-underline">{item.text}</Link>
                <span className="separator">-</span>
              </span>
            ))}
          </div>
          {/* Duplicate set for seamless infinite scroll */}
          <div className="service-marquee-content">
            {duplicatedItems.map((item, index) => (
              <span key={`solid2-${index}`} className="flex items-center">
                <Link to={item.href} className="hover:no-underline">{item.text}</Link>
                <span className="separator">-</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
