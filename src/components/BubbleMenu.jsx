import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

import './BubbleMenu.css';

const DEFAULT_ITEMS = [];

export default function BubbleMenu({
  className,
  style,
  menuBg = '#fff',
  menuContentColor = '#111',
  useFixedPosition = false,
  items,
  animationEase = 'back.out(1.5)',
  animationDuration = 0.5,
  staggerDelay = 0.12
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef(null);

  const bubblesRef = useRef([]);
  const labelRefs = useRef([]);

  const menuItems = items?.length ? items : DEFAULT_ITEMS;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMenuOpen(true);
        }
      },
      { threshold: 0 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);

    if (!container || !bubbles.length) return;

    if (isMenuOpen) {
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.set(bubbles, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
      gsap.set(labels, { y: 24, autoAlpha: 0 });

      bubbles.forEach((bubble, i) => {
        const item = menuItems[i];
        const delay = i * staggerDelay + gsap.utils.random(-0.05, 0.05);
        const tl = gsap.timeline({ delay });
        const isDesktop = window.innerWidth >= 900;

        tl.to(bubble, {
          scale: 1,
          autoAlpha: 1,
          x: isDesktop ? (item?.x ?? 0) : 0,
          y: isDesktop ? (item?.y ?? 0) : 0,
          rotation: isDesktop ? (item?.rotation ?? 0) : 0,
          duration: animationDuration,
          ease: animationEase
        });
        if (labels[i]) {
          tl.to(
            labels[i],
            {
              y: 0,
              autoAlpha: 1,
              duration: animationDuration,
              ease: 'power3.out'
            },
            `-=${animationDuration * 0.9}`
          );
        }
      });
    }
  }, [isMenuOpen, animationEase, animationDuration, staggerDelay]);

  useEffect(() => {
    const handleResize = () => {
      if (isMenuOpen) {
        const bubbles = bubblesRef.current.filter(Boolean);
        const isDesktop = window.innerWidth >= 900;

        bubbles.forEach((bubble, i) => {
          const item = menuItems[i];
          if (bubble && item) {
            const rotation = isDesktop ? (item.rotation ?? 0) : 0;
            const x = isDesktop ? (item.x ?? 0) : 0;
            const y = isDesktop ? (item.y ?? 0) : 0;
            gsap.set(bubble, { rotation, x, y });
          }
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, menuItems]);

  return (
    <div
      ref={containerRef}
      className={`bubble-menu-items !relative !inset-auto mt-12 w-full ${className || ''}`}
      style={style}
    >
      <ul className="pill-list" role="list" aria-label="Testimonials">
        {menuItems.map((item, idx) => (
          <li key={idx} role="none" className="pill-col">
            <div
              className="pill-link opacity-0 scale-0"
              onMouseEnter={() => {
                if (window.innerWidth >= 900 && bubblesRef.current[idx]) {
                  gsap.to(bubblesRef.current[idx], { scale: 1.06, duration: 0.3, ease: 'power2.out' });
                }
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 900 && bubblesRef.current[idx]) {
                  gsap.to(bubblesRef.current[idx], { scale: 1, duration: 0.3, ease: 'power2.out' });
                }
              }}
              style={{
                '--item-rot': `${item.rotation ?? 0}deg`,
                '--pill-bg': menuBg,
                '--pill-color': menuContentColor,
                '--hover-bg': item.hoverStyles?.bgColor || '#f3f4f6',
                '--hover-color': item.hoverStyles?.textColor || menuContentColor,
                zIndex: item.zIndex ?? 1
              }}
              ref={el => {
                if (el) bubblesRef.current[idx] = el;
              }}
            >
              <span
                className="pill-label opacity-0 translate-y-6"
                ref={el => {
                  if (el) labelRefs.current[idx] = el;
                }}
              >
                {item.label}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
