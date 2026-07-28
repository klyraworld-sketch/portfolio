import { Link } from "react-router-dom";
import { useRef, useEffect, useState, useMemo, useId } from "react";

export default function PlatformIntegrations({ bgClass = "bg-purple-dark" }) {
  const marqueeText =
    "SEO OPTIMIZATION ✦ PPC ADVERTISING ✦ SOCIAL MEDIA MARKETING ✦ EMAIL MARKETING ✦ CONTENT STRATEGY ✦ WEB DEVELOPMENT ✦ ";
  const speed = 2;
  const interactive = true;

  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (
      (hasTrailing ? marqueeText.replace(/\s+$/, "") : marqueeText) + "\u00A0"
    );
  }, [marqueeText]);

  const measureRef = useRef(null);
  const textPathRef = useRef(null);
  const pathRef = useRef(null);
  const [spacing, setSpacing] = useState(0);
  const [offset, setOffset] = useState(0);
  const uid = useId();
  const pathId = `curve-${uid}`;
  const pathD =
    "M0.629639 1.15771C82.9263 189.969 357.34 608.012 796.621 769.692C1235.9 931.372 1567.15 773.202 1711.79 678.175C1891.9 559.839 2155.65 289.609 2443.93 327.36C2732.2 365.111 3187.5 563.779 3568.82 1124.32";

  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef("left");
  const velRef = useRef(0);
  const targetSpeedRef = useRef(speed);
  const currentSpeedRef = useRef(speed);

  const totalText = spacing
    ? Array(Math.ceil(6000 / spacing) + 2)
        .fill(text)
        .join("")
    : text;
  const ready = spacing > 0;

  useEffect(() => {
    if (measureRef.current) {
      setSpacing(measureRef.current.getComputedTextLength());
    }
  }, [text]);

  useEffect(() => {
    if (!spacing) return;
    if (textPathRef.current) {
      const initial = -spacing;
      textPathRef.current.setAttribute("startOffset", initial + "px");
      setOffset(initial);
    }
  }, [spacing]);

  useEffect(() => {
    if (!spacing || !ready) return;
    let frame = 0;
    const step = () => {
      // Smoothly interpolate current speed towards target speed
      // Use a very small factor (0.01) when stopping for a "slowly slowly" effect,
      // and slightly faster (0.03) when resuming normal speed.
      const factor = targetSpeedRef.current === 0 ? 0.01 : 0.03;
      currentSpeedRef.current +=
        (targetSpeedRef.current - currentSpeedRef.current) * factor;

      if (!dragRef.current && textPathRef.current) {
        // Only update DOM if speed is meaningful to save performance
        if (Math.abs(currentSpeedRef.current) > 0.005) {
          const delta =
            dirRef.current === "right"
              ? currentSpeedRef.current
              : -currentSpeedRef.current;
          const currentOffset = parseFloat(
            textPathRef.current.getAttribute("startOffset") || "0",
          );
          let newOffset = currentOffset + delta;

          const wrapPoint = spacing;
          if (newOffset <= -wrapPoint) newOffset += wrapPoint;
          if (newOffset > 0) newOffset -= wrapPoint;

          textPathRef.current.setAttribute("startOffset", newOffset + "px");
          setOffset(newOffset);
        }
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, ready]);

  const onPointerDown = (e) => {
    if (!interactive) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
    e.target.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!interactive || !dragRef.current || !textPathRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;

    const currentOffset = parseFloat(
      textPathRef.current.getAttribute("startOffset") || "0",
    );
    let newOffset = currentOffset + dx * 2; // Multiplier for better drag feel on scaled SVG

    const wrapPoint = spacing;
    if (newOffset <= -wrapPoint) newOffset += wrapPoint;
    if (newOffset > 0) newOffset -= wrapPoint;

    textPathRef.current.setAttribute("startOffset", newOffset + "px");
    setOffset(newOffset);
  };

  const handlePointerEnter = () => {
    targetSpeedRef.current = 0; // Trigger slow down
  };

  const handlePointerLeave = () => {
    targetSpeedRef.current = speed; // Trigger speed up
    if (!interactive) return;
    dragRef.current = false;
    if (Math.abs(velRef.current) > 0) {
      dirRef.current = velRef.current > 0 ? "right" : "left";
    }
  };

  const endDrag = () => {
    if (!interactive) return;
    dragRef.current = false;
    if (Math.abs(velRef.current) > 0) {
      dirRef.current = velRef.current > 0 ? "right" : "left";
    }
  };

  const cursorStyle = interactive
    ? dragRef.current
      ? "grabbing"
      : "grab"
    : "auto";

  return (
    <section
      id="platform-integrations"
      className={`px-6 ${bgClass} overflow-hidden relative min-h-[900px] flex items-center font-body`}
    >
      <div className="max-w-[1280px] mx-auto w-full relative z-10 flex flex-col md:flex-row items-center justify-between pointer-events-none">
        {/* Left Side: Agency Content */}
        <div className="flex flex-col gap-6 max-w-[500px] relative z-20 w-full md:w-1/2 pointer-events-auto">
          {/* Agency Pills */}
          <div className="flex flex-wrap gap-3">
            {["SEO", "PPC", "Content", "Social"].map((platform) => (
              <div
                key={platform}
                className="flex items-center bg-transparent border border-white/30 rounded-full px-5 py-2 text-sm font-semibold text-off-white"
              >
                {platform}
              </div>
            ))}
          </div>

          <h2 className="text-4xl lg:text-[4rem] font-heading font-medium text-white leading-[1.1] tracking-tight mt-4">
            Accelerate your growth across all channels
          </h2>

          <p className="text-gray-muted text-lg lg:text-xl leading-relaxed mt-4 font-medium">
            Seamless data-driven strategies and creative campaigns tailored for
            your brand's unique audience.
          </p>

          <Link
            to="/work"
            className="bg-coral text-white rounded-xl px-8 py-4 font-semibold hover:bg-coral-light transition-all w-fit mt-6 inline-flex items-center gap-2 text-lg"
          >
            View Work
          </Link>
        </div>

        {/* Right Side: Phone Mockup - Now safely inside the flex layout to prevent overlap! */}
        <div className="hidden md:flex w-full md:w-1/2 justify-center md:justify-end pointer-events-auto mt-16 md:mt-0 relative z-20 pr-4 xl:pr-0 select-none">
          <div className="w-[360px] h-[750px] md:scale-[0.85] lg:scale-100 md:origin-right rounded-[3.5rem] border-[10px] border-black shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/20 bg-black relative select-none">
            {/* Hardware Buttons */}
            <div className="absolute -left-[12px] top-[120px] w-[3px] h-[25px] bg-[#222] rounded-l-sm"></div>
            <div className="absolute -left-[12px] top-[170px] w-[3px] h-[50px] bg-[#222] rounded-l-sm"></div>
            <div className="absolute -left-[12px] top-[235px] w-[3px] h-[50px] bg-[#222] rounded-l-sm"></div>
            <div className="absolute -right-[12px] top-[190px] w-[3px] h-[75px] bg-[#222] rounded-r-sm"></div>

            {/* Screen Content */}
            <div className="relative w-full h-full bg-purple-dark rounded-[3rem] overflow-hidden flex flex-col border border-white/5">
              {/* Dynamic Island */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[110px] h-[32px] bg-black rounded-full z-50 flex items-center justify-end px-2"></div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[120px] h-[5px] bg-white rounded-full z-50"></div>

              {/* Social Media Dashboard Content */}
              <div className="flex-1 p-0 flex flex-col relative overflow-hidden bg-purple-dark">
                <style>
                  {`
                    @keyframes bubbleUp {
                      0% { transform: translateY(0) scale(0.5) rotate(-10deg); opacity: 0; }
                      20% { transform: translateY(-20px) scale(1.2) rotate(10deg); opacity: 1; }
                      100% { transform: translateY(-160px) scale(1) rotate(-10deg); opacity: 0; }
                    }
                    .bubble-anim {
                      animation: bubbleUp 2s ease-in infinite;
                    }
                  `}
                </style>

                {/* Social Header (Instagram style) */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 mt-12 bg-purple-dark z-10 relative">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-coral to-purple-light p-[2px]">
                      <div className="w-full h-full bg-purple-dark rounded-full overflow-hidden border-[2px] border-purple-deep">
                        <img
                          src="/Klyra_World.jpeg"
                          alt="Klyra World"
                          className="w-full h-full object-cover pointer-events-none"
                          draggable={false}
                        />
                      </div>
                    </div>
                    <span className="text-white font-semibold text-sm tracking-tight">
                      klyraworld
                    </span>
                  </div>
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="5" cy="12" r="2" />
                    <circle cx="12" cy="12" r="2" />
                    <circle cx="19" cy="12" r="2" />
                  </svg>
                </div>

                {/* Social Post Content */}
                <div className="w-full aspect-[4/5] bg-purple-dark flex items-center justify-center relative overflow-hidden">
                  {/* Mock image background */}
                  <img
                    src="/WhatsApp Image 2026-07-20 at 8.11.44 PM.jpeg"
                    alt="Klyra World Post"
                    className="w-full h-full object-cover pointer-events-none"
                    draggable={false}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "/WhatsApp Image 2026-07-20 at 8.11.44 PM.jpeg";
                    }}
                  />

                  {/* Bubbling emojis animation container */}
                  <div className="absolute bottom-4 left-4 w-12 h-32 pointer-events-none z-20">
                    {["❤️", "🔥", "👍", "❤️", "🚀", "😍", "❤️"].map(
                      (emoji, i) => (
                        <div
                          key={i}
                          className="absolute bottom-0 text-3xl bubble-anim opacity-0 drop-shadow-lg"
                          style={{
                            left: `${((i % 3) - 1) * 12}px`,
                            animationDelay: `${i * 0.25}s`,
                            animationDuration: `${1.5 + (i % 2) * 0.5}s`,
                          }}
                        >
                          {emoji}
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Social Actions (Instagram style) */}
                <div className="px-4 py-3 bg-purple-dark relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      {/* Heart (filled red) */}
                      <svg
                        className="w-7 h-7 text-coral animate-[pulse_1s_ease-in-out_infinite]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                      {/* Comment */}
                      <svg
                        className="w-7 h-7 text-white hover:text-gray-300 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                      {/* Send */}
                      <svg
                        className="w-7 h-7 text-white hover:text-gray-300 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                      </svg>
                    </div>
                    {/* Save */}
                    <svg
                      className="w-7 h-7 text-white hover:text-gray-300 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>

                  <div className="text-white text-sm font-semibold mb-1">
                    likes
                  </div>
                  <div className="text-white text-sm leading-snug">
                    <span className="font-semibold mr-2">klyraworld</span>
                    Launching viral campaigns 🚀 #marketing #growth #digital
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Interactive CurvedLoop Text on Custom Path */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden h-full pointer-events-none">
        {/* Wrapper strategically positioned so the animated SVG path flows perfectly across the layout */}
          <div
            className="absolute left-[-300px] sm:left-[-400px] md:left-[-800px] top-[-150px] sm:top-[50px] md:top-[150px] transform scale-[0.4] sm:scale-[0.5] md:scale-[0.65] lg:scale-[0.8] origin-top-left"
            style={{ cursor: cursorStyle }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="3570"
            height="955"
            viewBox="0 0 3570 955"
            fill="none"
            className="block w-[3570px] h-[1125px] overflow-visible select-none"
          >
            <text
              ref={measureRef}
              xmlSpace="preserve"
              style={{
                visibility: "hidden",
                opacity: 0,
                pointerEvents: "none",
                fontSize: "140px",
                fontWeight: 800,
                textTransform: "uppercase",
              }}
            >
              {text}
            </text>

            <defs>
              <path
                ref={pathRef}
                id={pathId}
                d={pathD}
                fill="none"
                stroke="transparent"
              />
            </defs>

            {ready && (
              <text
                xmlSpace="preserve"
                className="opacity-20 md:opacity-80"
                style={{
                  fontSize: "140px",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  fill: "var(--color-off-white)",
                }}
              >
                <textPath
                  ref={textPathRef}
                  href={`#${pathId}`}
                  startOffset={offset + "px"}
                  xmlSpace="preserve"
                >
                  {totalText}
                </textPath>
              </text>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}
