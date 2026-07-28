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
import { StaggeredMenu } from "./ui/StaggeredMenu";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Services", link: "/services" },
  { name: "Work", link: "/work" },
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
    <>
      <div className="fixed top-4 inset-x-0 max-w-7xl mx-auto z-[9990] hidden md:block">
        <ResizableNavbar className="top-[10px] pointer-events-auto">
          {/* Desktop Navigation */}
          <NavBody>
            <CustomLogo />
            <NavItems
              items={navLinks}
              onItemClick={(e) => {
                const href = e.currentTarget.getAttribute("href");
                if (href?.startsWith("#")) {
                  e.preventDefault();
                  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                }
              }}
            />
          </NavBody>
        </ResizableNavbar>
      </div>

      {/* Mobile Navigation - Visible only on mobile screens */}
      <div className="block md:hidden">
        <StaggeredMenu
          items={navLinks.map(n => ({ label: n.name, link: n.link }))}
          displaySocials={false}
          position="right"
          isFixed={true}
          logoUrl="/Klyra_World.jpeg"
          colors={["#5b3fa0", "#3d2b7a", "#2d1b69"]}
          accentColor="#ff6b6b"
        />
      </div>
    </>
  );
}
