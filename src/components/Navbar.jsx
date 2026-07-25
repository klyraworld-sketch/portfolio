import { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  Navbar as ResizableNavbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "./ui/resizable-navbar";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Services", link: "/services" },
  { name: "Case Studies", link: "/case-studies" },
  { name: "Contact", link: "/contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const CustomLogo = () => (
    <Link
      to="/"
      className="relative z-20 flex items-center gap-3 px-2 py-1 shrink-0 whitespace-nowrap"
    >
      <img
        src="/Klyra_World.jpeg"
        alt="Klyra World logo"
        className="h-10 w-auto rounded-lg shadow-lg"
      />
      <span className="font-heading font-bold text-white text-xl tracking-tight hidden sm:block">
        Klyra World
      </span>
    </Link>
  );

  return (
    <div className="fixed top-0 left-0 w-full z-[100] pointer-events-none">
      <ResizableNavbar className="top-[10px] pointer-events-auto">
        {/* Desktop Navigation */}
        <NavBody>
          <CustomLogo />
          <NavItems
            items={navLinks}
            onItemClick={(e) => {
              // Let standard href navigation happen for now
            }}
          />
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <CustomLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
            className="border border-white/10"
          >
            {navLinks.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  navigate(item.link);
                }}
                className={`relative text-lg font-medium px-4 py-2 ${location.pathname === item.link ? "text-coral" : "text-white"}`}
              >
                <span className="block">{item.name}</span>
              </a>
            ))}
          </MobileNavMenu>
        </MobileNav>
      </ResizableNavbar>
    </div>
  );
}
